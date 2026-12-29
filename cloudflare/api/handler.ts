/** Every address under /api/portal/: who may use it, and what it answers. */

import { Buffer } from "node:buffer";
import { randomBytes } from "node:crypto";
import { env } from "cloudflare:workers";
import type { PartnerKind, PlanKind } from "../../lib/portal/types";
import { changeForTest, config, isOpen } from "./config";
import { addSampleCustomers, demoOnly, demoPage, openSample } from "./demo";
import { ApiError, notFound } from "./errors";
import { payDetails, payTo } from "./paymentDetails";
import { checkNewPassword, hashPassword, passwordMatches, sameSecret } from "./passwords";
import * as records from "./records";
import * as referrals from "./referrals";
import * as rules from "./rules";
import { compress, MAX_UPLOAD_BYTES } from "./screenshots";
import * as services from "./services";
import { endOtherSessions, endSession, signedInAccount, startSession, SESSION_SECONDS, type Account } from "./sessions";
import { first, rows, run } from "./store";
import { countTry, forgetLastTry, forgetTries } from "./throttle";

const SESSION_COOKIE = "sire_session";
const TOKEN_COOKIE = "sire_csrf"; // The website's pages read this one and send it back with every change.
const PATH = "/api/portal/";

// --- Reading a request --------------------------------------------------------------------

type Data = Record<string, unknown>;

/** One request, its cookies and the cookies to send back. */
class Visit {
    readonly url: URL;
    private readonly cookies: Map<string, string>;
    readonly setCookies: string[] = [];

    constructor(readonly request: Request) {
        this.url = new URL(request.url);
        this.cookies = new Map(
            (request.headers.get("cookie") ?? "").split(/; */).map((pair) => {
                const at = pair.indexOf("=");
                return [pair.slice(0, at), pair.slice(at + 1)];
            }),
        );
    }

    get session() {
        return this.cookies.get(SESSION_COOKIE);
    }

    get token() {
        return this.cookies.get(TOKEN_COOKIE);
    }

    /** Cloudflare sets this header itself, so a visitor can't make it up. */
    get address() {
        return this.request.headers.get("cf-connecting-ip") ?? "";
    }

    setCookie(name: string, value: string, path: string, maxAge: number, hidden: boolean) {
        const secure = this.url.protocol === "https:" ? "; Secure" : "";
        this.setCookies.push(`${name}=${value}; Path=${path}; Max-Age=${maxAge}; SameSite=Lax${secure}${hidden ? "; HttpOnly" : ""}`);
    }

    setSession(value: string) {
        this.setCookie(SESSION_COOKIE, value, PATH, value ? SESSION_SECONDS : 0, true);
    }

    async json(): Promise<Data> {
        const data: unknown = await this.request.json().catch(() => null);
        if (!data || typeof data !== "object" || Array.isArray(data)) throw new ApiError("That request could not be read.");
        return data as Data;
    }
}

function text(data: Data, name: string, label: string, longest: number, needed = true): string {
    const raw = data[name];
    const value = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
    if (needed && !value) throw new ApiError(`${label} is needed.`, 400, name);
    if (value.length > longest) throw new ApiError(`${label} is too long.`, 400, name);
    return value;
}

function optionalDay(data: Data, name: string): string | null {
    const value = data[name];
    if (!value) return null;
    if (!rules.isDay(value)) throw new ApiError("Please check the date.", 400, name);
    return value;
}

const reason = (data: Data) => text(data, "reason", "The reason", 200);

const bankFields = (data: Data) => ({
    holder: text(data, "holder", "The account holder's name", 80),
    bankName: text(data, "bankName", "The bank's name", 80),
    number: text(data, "number", "The account number", 30),
    ifsc: text(data, "ifsc", "The IFSC code", 20),
});

const DONE = { ok: true };

// --- Everyone -------------------------------------------------------------------------------

async function me(visit: Visit) {
    if (!visit.token) visit.setCookie(TOKEN_COOKIE, randomBytes(24).toString("base64url"), "/", 365 * 24 * 60 * 60, false);
    const user = await signedInAccount(visit.session);
    return { user: user ? { ...records.person(user), role: user.role, mustChangePassword: Boolean(user.must_change_password) } : null };
}

async function logIn(visit: Visit) {
    const data = await visit.json();
    const role = data.role === "admin" ? "admin" : "customer";
    const typed = text(data, "id", "The ID", 40);
    const loginId = role === "admin" ? typed.toLowerCase() : typed.toUpperCase();
    const { password } = data;
    if (typeof password !== "string" || !password || password.length > 200) {
        throw new ApiError("The password is needed.", 400, "password");
    }
    const anywhere = `login:${loginId}`;
    const here = `${anywhere}:${visit.address}`;
    await countTry({ key: here, tries: 5, minutes: 15 }, { key: anywhere, tries: 30, minutes: 60 });
    const user = await first<Account>("SELECT * FROM accounts WHERE login_id = ? AND role = ?", loginId, role);
    if (!(await passwordMatches(password, user?.password)) || !user) {
        throw new ApiError("That ID and password don't match. Please check and try again.");
    }
    await run(forgetTries(here), forgetLastTry(anywhere));
    visit.setSession(await startSession(user.id));
    return { mustChangePassword: Boolean(user.must_change_password) };
}

async function logOut(visit: Visit) {
    if (visit.session) await run(endSession(visit.session));
    visit.setSession("");
    return DONE;
}

async function changePassword(visit: Visit) {
    const user = await signedInAccount(visit.session);
    if (!user) throw new ApiError("Please log in.", 401);
    const { current, new: chosen } = await visit.json();
    const key = `password:${user.login_id}`;
    await countTry({ key, tries: 5, minutes: 15 });
    if (typeof current !== "string" || current.length > 200 || !(await passwordMatches(current, user.password))) {
        throw new ApiError("The current password isn't right.", 400, "current");
    }
    await run(forgetTries(key));
    if (typeof chosen !== "string" || chosen.length > 200 || chosen === current) {
        throw new ApiError("Please choose a new password.", 400, "new");
    }
    checkNewPassword(chosen, user.login_id);
    await run(
        ["UPDATE accounts SET password = ?, must_change_password = 0 WHERE id = ?", await hashPassword(chosen), user.id],
        endOtherSessions(user.id, visit.session),
        services.history(user.id, user.role === "customer" ? user.id : null, "Changed their own password"),
    );
    return DONE;
}

/** The plan and amount that a customer asks for. */
function openPlan(data: Data) {
    const plan = services.cleanPlan(data.plan, data.amount);
    if (!isOpen(plan.kind)) throw new ApiError("This plan can't be started online yet. Please call SIRE India.", 403, "plan");
    return plan;
}

async function requestAccount(visit: Visit) {
    const data = await visit.json();
    if (data.website) return DONE; // A hidden box that only a spam program fills in.
    const { kind, amount } = openPlan(data);
    const name = text(data, "name", "Your name", 80);
    const mobile = services.cleanMobile(text(data, "mobile", "Your mobile number", 20));
    await countTry({ key: `request:${visit.address}`, tries: 10, minutes: 60 }, { key: `request:${mobile}`, tries: 5, minutes: 60 });
    const partner = await referrals.partnerWithCode(text(data, "referral", "The referral code", 20, false));
    await services.requestPlan(kind, amount, name, mobile, { partnerId: partner?.id });
    return DONE;
}

/** The screenshot, for the customer who sent it and for admins. No one else, link or not. */
async function proofImage(visit: Visit, id: number) {
    const user = await signedInAccount(visit.session);
    if (!user || user.must_change_password) throw new ApiError("Please log in.", 401);
    const found = await first<{ image: string }>(
        `SELECT HEX(s.image) AS image FROM screenshots s JOIN proofs f ON f.id = s.proof_id
         JOIN instalments i ON i.id = f.instalment_id JOIN plans p ON p.id = i.plan_id
         WHERE s.proof_id = ? AND (p.account_id = ? OR ? = 'admin')`,
        id, user.id, user.role,
    );
    if (!found) throw notFound();
    return new Response(new Uint8Array(Buffer.from(found.image, "hex")), {
        headers: { "Content-Type": "image/avif", "Content-Security-Policy": "default-src 'none'" },
    });
}

/**
 * Makes an office login, or gives an existing one a new password. It works only while the owner keeps
 * a SETUP_CODE in Cloudflare, and only for someone who knows it.
 */
async function setUpAdmin(visit: Visit) {
    const data = await visit.json();
    const { setupCode } = config();
    if (setupCode.length < 12) {
        throw new ApiError("Setup is switched off. Add a SETUP_CODE of 12 or more characters in Cloudflare first.", 403);
    }
    await countTry({ key: "setup", tries: 10, minutes: 60 });
    if (!sameSecret(String(data.code ?? ""), setupCode)) throw new ApiError("That setup code isn't right.", 400, "code");
    const loginId = text(data, "id", "The Admin ID", 40).toLowerCase();
    if (!/^[a-z0-9._-]{2,40}$/.test(loginId)) throw new ApiError("The Admin ID can have only letters and numbers.", 400, "id");
    const name = text(data, "name", "The name", 80);
    const password = typeof data.password === "string" && data.password.length <= 200 ? data.password : "";
    checkNewPassword(password, loginId);
    const at = rules.clock.now().toISOString();
    const isAdmin = "(SELECT id FROM accounts WHERE login_id = ? AND role = 'admin')";
    await run(
        [
            `INSERT INTO accounts (login_id, role, name, password, created_at) VALUES (?, 'admin', ?, ?, ?)
             ON CONFLICT (login_id) DO UPDATE SET name = excluded.name, password = excluded.password WHERE role = 'admin'`,
            loginId, name, await hashPassword(password), at,
        ],
        [`DELETE FROM sessions WHERE account_id = ${isAdmin}`, loginId],
        [`INSERT INTO events (at, actor_id, text) VALUES (?, ${isAdmin}, 'Set up this office login with the setup code')`, at, loginId],
        forgetTries("setup"),
    );
    return DONE;
}

/** Fills the empty database of the test address with made-up customers. */
async function startDemo({ url }: Visit) {
    demoOnly(url);
    return addSampleCustomers();
}

async function showDemo({ url }: Visit) {
    demoOnly(url);
    return demoPage();
}

/** Opens a made-up customer or the made-up office, without a password. */
async function openDemo(visit: Visit) {
    demoOnly(visit.url);
    const { session, page } = await openSample((await visit.json()).who);
    visit.setSession(session);
    return { page };
}

// --- Customer --------------------------------------------------------------------------------

async function dashboard(_: Visit, user: Account) {
    const [plans, [bank, waitingRequests]] = await Promise.all([
        records.loadPlans("p.account_id = ?", user.id),
        run(
            records.bankOf(user.id),
            ["SELECT id, kind, amount FROM requests WHERE account_id = ? AND status = 'new' ORDER BY id", user.id],
        ),
    ]);
    return {
        today: rules.today(),
        customer: records.person(user),
        plans: plans.map(({ plan }) => plan),
        bank: records.showBank(bank[0] as records.BankRow, user.role),
        waitingRequests,
    };
}

type Payable = records.InstalmentRow & { kind: PlanKind; account_id: number };

/** A payment that can be made now: a customer's own, or anyone's for the office. */
async function payable(user: Account, id: number): Promise<Payable> {
    const items = await rows<Payable>(
        `SELECT i.*, p.kind, p.account_id FROM instalments i JOIN plans p ON p.id = i.plan_id
         WHERE (p.account_id = ? OR ? = 'admin') AND i.plan_id = (SELECT plan_id FROM instalments WHERE id = ?) ORDER BY i.number`,
        user.id, user.role, id,
    );
    const item = items.find((one) => one.id === id);
    if (!item) throw notFound();
    if (!records.canPay(item, items)) throw new ApiError("This payment was already sent, or isn't due yet.", 409);
    return item;
}

/** Where to send the money. */
async function pay(_: Visit, user: Account, id: number) {
    const item = await payable(user, id);
    return {
        customer: records.person(user),
        kind: item.kind,
        month: item.number,
        amount: item.amount,
        dueOn: item.due_on,
        payTo: await payTo(item.kind, item.amount, item.number, user.login_id),
        chequeName: config().bank.holder,
    };
}

/**
 * How it was paid, with the transaction ID or cheque number and a picture. Cash and cheques may come
 * without a picture. Customers send it for themselves, and the office for anyone.
 */
async function sendProof(visit: Visit, user: Account, id: number) {
    const item = await payable(user, id);
    const form = await visit.request.formData().catch(() => new FormData());
    const field = (name: string) => String(form.get(name) ?? "");
    const paid = services.cleanPaidWith(item.kind, field("method"), field("transactionId"));
    const picture = form.get("screenshot");
    const needsPicture = paid.method === "upi" || paid.method === "bank";
    const image = needsPicture || picture ? await compress(picture) : null;
    return { proofId: await services.sendProof(user, item.account_id, item.kind, item, paid, image) };
}

async function saveOwnBank(visit: Visit, user: Account) {
    await services.saveBank(user, user, bankFields(await visit.json()));
    return DONE;
}

async function requestAnotherPlan(visit: Visit, user: Account) {
    const data = await visit.json();
    const { kind, amount } = openPlan(data);
    const waiting = await rows("SELECT id FROM requests WHERE account_id = ? AND status = 'new'", user.id);
    if (waiting.length >= 5) throw new ApiError("SIRE India is still checking your earlier requests.");
    await services.requestPlan(kind, amount, user.name, user.mobile, { account: user });
    return DONE;
}

// --- Admin --------------------------------------------------------------------------------------

async function adminRequests() {
    type Row = { id: number; name: string; mobile: string; kind: PlanKind; amount: number; created_at: string; account_id: number | null; partner_id: number | null };
    const [requests, accounts, partners] = (await run(
        ["SELECT * FROM requests WHERE status = 'new' ORDER BY id"],
        [
            `SELECT id, login_id, name, mobile FROM accounts WHERE role = 'customer'
             AND mobile IN (SELECT mobile FROM requests WHERE status = 'new') ORDER BY id`,
        ],
        ["SELECT * FROM partners WHERE id IN (SELECT partner_id FROM requests WHERE status = 'new')"],
    )) as [Row[], Account[], referrals.PartnerRow[]];
    return {
        firstDue: rules.defaultFirstDue(rules.today()),
        requests: requests.map((row) => {
            const owner = accounts.find((account) => account.id === row.account_id);
            const partner = partners.find(({ id }) => id === row.partner_id);
            return {
                id: row.id,
                name: row.name,
                mobile: row.mobile,
                kind: row.kind,
                amount: row.amount,
                sentAt: rules.indiaTime(row.created_at),
                customer: owner ? records.person(owner) : null,
                referredBy: partner ? referrals.showReferrer(partner) : null,
                sameMobile: owner ? [] : accounts.filter((account) => account.mobile === row.mobile).map(records.person),
            };
        }),
    };
}

async function approveRequest(visit: Visit, admin: Account, id: number) {
    const data = await visit.json();
    const existing = text(data, "existingId", "The User ID", 40, false);
    const { account, password } = await services.approveRequest(admin, id, optionalDay(data, "firstDue"), existing);
    return { customer: records.person(account), password };
}

async function rejectRequest(_: Visit, admin: Account, id: number) {
    await services.rejectRequest(admin, id);
    return DONE;
}

async function adminPayments() {
    const [waiting, recent] = (await run(
        [`${records.PROOFS} WHERE f.status = 'pending' ORDER BY f.id`],
        [`${records.PROOFS} WHERE f.status <> 'pending' ORDER BY f.decided_at DESC LIMIT 20`],
    )) as records.ProofRow[][];
    return { waiting: waiting.map(records.showProof), recent: recent.map(records.showProof) };
}

async function adminPayment(_: Visit, __: Account, id: number) {
    const proof = await records.findProof(id);
    if (!proof) throw notFound();
    const sameId = await rows<records.ProofRow>(
        `${records.PROOFS} WHERE f.transaction_id = ? AND f.transaction_id <> '' AND (f.method = 'cheque') = (? = 'cheque')
         AND f.id <> ? AND f.status <> 'rejected'`,
        proof.transaction_id, proof.method, id,
    );
    return {
        payment: records.showProof(proof),
        today: rules.today(),
        alsoUsedFor: sameId.map((row) => ({ customer: records.person(row), kind: row.kind, month: row.number })),
    };
}

async function acceptPayment(visit: Visit, admin: Account, id: number) {
    await services.acceptProof(admin, id, optionalDay(await visit.json(), "receivedOn"));
    return DONE;
}

async function rejectPayment(visit: Visit, admin: Account, id: number) {
    await services.rejectProof(admin, id, reason(await visit.json()));
    return DONE;
}

async function undoPayment(visit: Visit, admin: Account, id: number) {
    await services.undoAccept(admin, id, reason(await visit.json()));
    return DONE;
}

async function adminCustomers(visit: Visit) {
    const kind: PlanKind = visit.url.searchParams.get("plan") === "income" ? "income" : "card";
    const search = (visit.url.searchParams.get("q") ?? "").trim().slice(0, 40);
    const like = (value: string) => `%${value.replace(/[\\%_]/g, "\\$&")}%`;
    const [plans, counted] = await Promise.all([
        search
            ? records.loadPlans(
                  `p.kind = ? AND (a.name LIKE ? ESCAPE '\\' OR a.login_id LIKE ? ESCAPE '\\' OR a.mobile LIKE ? ESCAPE '\\')`,
                  kind, like(search), like(search), like(search.replace(/\s/g, "")),
              )
            : records.loadPlans("p.kind = ?", kind),
        rows<{ kind: PlanKind; n: number }>("SELECT kind, COUNT(*) AS n FROM plans GROUP BY kind"),
    ]);
    const today = rules.today();
    const customers = plans.map(({ owner, plan }) => {
        const row = { planId: plan.id, customer: owner, amount: plan.amount, startedOn: plan.startedOn };
        if (plan.kind === "income") {
            const payouts = plan.payouts ?? [];
            const next = payouts.find((payout) => payout.status !== "paid");
            return {
                ...row,
                status: plan.instalments[0].status,
                paid: payouts.filter((payout) => payout.status === "paid").length,
                next: next ? { dueOn: next.dueOn, amount: next.amount } : null,
                months: rules.INCOME_MONTHS,
            };
        }
        const soFar = plan.instalments.filter((item) => item.dueOn! <= rules.monthEnd(today));
        const current = soFar.find((item) => item.status !== "done") ?? soFar.at(-1) ?? plan.instalments[0];
        return {
            ...row,
            month: current.month,
            status: current.status,
            paid: plan.instalments.filter((item) => item.status === "done").length,
            months: plan.instalments.length,
        };
    });
    const count = (wanted: PlanKind) => counted.find((row) => row.kind === wanted)?.n ?? 0;
    return { today, customers, counts: { card: count("card"), income: count("income") } };
}

async function findCustomer(loginId: string): Promise<Account> {
    const account = await first<Account>("SELECT * FROM accounts WHERE role = 'customer' AND login_id = ?", loginId);
    if (!account) throw notFound();
    return account;
}

async function adminCustomer(_: Visit, admin: Account, loginId: string) {
    const account = await findCustomer(loginId);
    const [plans, [bank, events]] = await Promise.all([
        records.loadPlans("p.account_id = ?", account.id),
        run(
            records.bankOf(account.id),
            [
                `SELECT e.id, e.at, e.text, COALESCE(a.name, '') AS by FROM events e LEFT JOIN accounts a ON a.id = e.actor_id
                 WHERE e.customer_id = ? ORDER BY e.id DESC`,
                account.id,
            ],
        ),
    ]);
    return {
        today: rules.today(),
        customer: records.person(account),
        referredBy: account.partner_id ? referrals.showReferrer(await referrals.findPartner(account.partner_id)) : null,
        plans: plans.map(({ plan }) => plan),
        bank: records.showBank(bank[0] as records.BankRow, admin.role),
        history: (events as { id: number; at: string; by: string; text: string }[]).map((event) => ({ ...event, at: rules.indiaTime(event.at) })),
    };
}

async function saveCustomerBank(visit: Visit, admin: Account, loginId: string) {
    await services.saveBank(admin, await findCustomer(loginId), bankFields(await visit.json()));
    return DONE;
}

async function resetCustomerPassword(_: Visit, admin: Account, loginId: string) {
    const account = await findCustomer(loginId);
    return { customer: records.person(account), password: await services.resetPassword(admin, account) };
}

async function setCustomerReferrer(visit: Visit, admin: Account, loginId: string) {
    const partner = await referrals.partnerWithCode(text(await visit.json(), "code", "The referral code", 20, false));
    await services.setReferrer(admin, await findCustomer(loginId), partner && referrals.showReferrer(partner));
    return DONE;
}

const adminPartners = async () => ({ partners: await referrals.listPartners() });

async function adminPartner(_: Visit, __: Account, id: number) {
    const partner = await referrals.showPartner(id);
    const plans = await records.loadPlans("a.partner_id = ?", id);
    return {
        partner,
        customers: plans.map(({ owner, plan }) => ({
            planId: plan.id,
            customer: owner,
            kind: plan.kind,
            amount: plan.amount,
            paid: plan.instalments.filter((item) => item.status === "done").length,
            payments: plan.instalments.length,
        })),
    };
}

const partnerFields = (data: Data) => ({
    kind: text(data, "kind", "Employee or partner", 20) as PartnerKind,
    name: text(data, "name", "The name", 80),
    mobile: services.cleanMobile(text(data, "mobile", "The mobile number", 20)),
    aadhaarLast4: text(data, "aadhaarLast4", "The last 4 digits of the Aadhaar number", 4),
});

async function addPartner(visit: Visit, admin: Account) {
    return { partner: await referrals.addPartner(admin, partnerFields(await visit.json())) };
}

async function changePartner(visit: Visit, admin: Account, id: number) {
    await referrals.changePartner(admin, id, partnerFields(await visit.json()));
    return DONE;
}

/** One month's payouts. The current month also lists earlier ones that are still unpaid. */
async function adminPayouts(visit: Visit, admin: Account) {
    const today = rules.today();
    const month = `${visit.url.searchParams.get("month") || today.slice(0, 7)}-01`;
    if (!rules.isDay(month)) throw new ApiError("Please check the month.");
    const isThisMonth = month === rules.monthStart(today);
    const items = await rows<records.PayoutRow & Account & records.BankRow & { bank_number: string }>(
        `SELECT a.login_id, a.name, a.mobile, b.holder, b.bank_name, b.ifsc, b.number AS bank_number, o.*
         FROM payouts o JOIN plans p ON p.id = o.plan_id JOIN accounts a ON a.id = p.account_id LEFT JOIN banks b ON b.account_id = a.id
         WHERE o.due_on BETWEEN ? AND ? OR (? AND o.due_on < ? AND o.paid_on IS NULL) ORDER BY o.due_on, o.id`,
        month, rules.monthEnd(month), isThisMonth ? 1 : 0, month,
    );
    return {
        today,
        month,
        payouts: items.map((item) => ({
            ...records.showPayout(item, false),
            customer: records.person(item),
            bank: records.showBank({ ...item, number: item.bank_number }, admin.role),
        })),
    };
}

async function payoutPaid(visit: Visit, admin: Account, id: number) {
    await services.markPayoutPaid(admin, id, text(await visit.json(), "transactionId", "The transaction ID", 60));
    return DONE;
}

async function undoPayout(visit: Visit, admin: Account, id: number) {
    await services.undoPayoutPaid(admin, id, reason(await visit.json()));
    return DONE;
}

// --- Which address does what ------------------------------------------------------------------

/** What an address answers: data for JSON, or a finished response. */
type Answer = Promise<object | Response>;
type Open = (visit: Visit, id: number) => Answer;
type SignedIn = (visit: Visit, user: Account, id: number) => Answer;
type SignedInByName = (visit: Visit, user: Account, loginId: string) => Answer;

// ":id" is a number. ":user" is a customer's User ID.
const EVERYONE: Record<string, Open> = {
    "GET me": me,
    "POST login": logIn,
    "POST logout": logOut,
    "POST password": changePassword,
    "POST requests": requestAccount,
    "GET proofs/:id/image": proofImage,
    "POST admin/setup": setUpAdmin,
    "GET demo": showDemo,
    "POST demo": startDemo,
    "POST demo/open": openDemo,
};
const CUSTOMER: Record<string, SignedIn> = {
    "GET dashboard": dashboard,
    "GET pay/:id": pay,
    "POST pay/:id": sendProof,
    "POST bank": saveOwnBank,
    "POST another-plan": requestAnotherPlan,
};
const ADMIN: Record<string, SignedIn> = {
    "GET admin/requests": adminRequests,
    "POST admin/requests/:id/approve": approveRequest,
    "POST admin/requests/:id/reject": rejectRequest,
    "POST admin/pay/:id": sendProof,
    "GET admin/payments": adminPayments,
    "GET admin/payments/:id": adminPayment,
    "POST admin/payments/:id/accept": acceptPayment,
    "POST admin/payments/:id/reject": rejectPayment,
    "POST admin/payments/:id/undo": undoPayment,
    "GET admin/customers": adminCustomers,
    "GET admin/partners": adminPartners,
    "POST admin/partners": addPartner,
    "GET admin/partners/:id": adminPartner,
    "POST admin/partners/:id": changePartner,
    "GET admin/payouts": adminPayouts,
    "GET admin/pay-details": payDetails,
    "POST admin/payouts/:id/paid": payoutPaid,
    "POST admin/payouts/:id/undo": undoPayout,
};
const ADMIN_BY_NAME: Record<string, SignedInByName> = {
    "GET admin/customers/:user": adminCustomer,
    "POST admin/customers/:user/bank": saveCustomerBank,
    "POST admin/customers/:user/password": resetCustomerPassword,
    "POST admin/customers/:user/referrer": setCustomerReferrer,
};

/** Allows only a signed-in person with this role. Others get 401, never a hint. */
async function signedInAs(role: Account["role"], visit: Visit): Promise<Account> {
    const user = await signedInAccount(visit.session);
    if (user?.role !== role) throw new ApiError("Please log in.", 401);
    if (user.must_change_password) throw new ApiError("Please choose your own password first.", 403);
    return user;
}

async function answer(visit: Visit): Answer {
    const { request, url } = visit;
    const path = url.pathname.slice(PATH.length).replace(/\/$/, "");
    const user = path.match(/^admin\/customers\/([^/]+)/)?.[1];
    const id = user ? undefined : path.match(/\/(\d{1,15})(?=\/|$)/)?.[1];
    const pattern = user ? path.replace(user, ":user") : id ? path.replace(`/${id}`, "/:id") : path;
    const route = `${request.method} ${pattern}`;

    if (request.method === "POST") await checkChange(visit);
    if (Object.hasOwn(EVERYONE, route)) return EVERYONE[route](visit, Number(id));
    if (Object.hasOwn(CUSTOMER, route)) return CUSTOMER[route](visit, await signedInAs("customer", visit), Number(id));
    if (Object.hasOwn(ADMIN, route)) return ADMIN[route](visit, await signedInAs("admin", visit), Number(id));
    if (user && Object.hasOwn(ADMIN_BY_NAME, route)) {
        return ADMIN_BY_NAME[route](visit, await signedInAs("admin", visit), decodeURIComponent(user));
    }
    throw notFound();
}

/** Every change must come from this website's own pages, and be of a sensible size. */
async function checkChange({ request, token, url }: Visit) {
    const length = Number(request.headers.get("content-length") ?? Infinity); // Every browser says how much it sends.
    if (length > MAX_UPLOAD_BYTES + 100_000) {
        throw new ApiError("That file is too big. Please send one under 4 MB.", 413);
    }
    const origin = request.headers.get("origin");
    const fromHere = !origin || origin === url.origin;
    if (!fromHere || !token || request.headers.get("x-csrftoken") !== token) {
        throw new ApiError("This page was open for too long. Please reload it and try again.", 403);
    }
}

/** The automatic tests bring their own time and settings with each request. */
function prepareTest(request: Request) {
    const { now = "", settings = {} } = JSON.parse(request.headers.get("x-test") ?? "{}");
    rules.clock.pretend = now;
    changeForTest(settings);
}

export async function handle(request: Request): Promise<Response> {
    const visit = new Visit(request);
    let response: Response;
    try {
        if (env.TESTING === "1") prepareTest(request);
        const result = await answer(visit);
        response = result instanceof Response ? result : Response.json(result);
    } catch (problem) {
        const known = problem instanceof ApiError;
        if (!known) console.error("Portal:", problem);
        const { message, status, field } = known ? problem : new ApiError("Something went wrong. Please try again.", 500);
        response = Response.json({ error: message, field }, { status });
    }
    // Nothing here may be kept by a browser, proxy or search engine.
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("X-Content-Type-Options", "nosniff");
    for (const cookie of visit.setCookies) response.headers.append("Set-Cookie", cookie);
    return response;
}
