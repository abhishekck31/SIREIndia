/**
 * Every change to a customer's money records happens here.
 *
 * Each function saves everything in one run (all or nothing) together with a line of history, and
 * only if the record is still in the state the person saw. Two admins pressing the same button at
 * the same time can't count a payment twice.
 */

import { Buffer } from "node:buffer";
import { METHOD_NAME, methodsFor, ONLINE_METHOD } from "../../lib/portal/methods";
import type { PaymentMethod, PlanKind, Referrer } from "../../lib/portal/types";
import { ApiError, alreadyChanged, notFound } from "./errors";
import { config } from "./config";
import { hashPassword, newPassword } from "./passwords";
import { findProof, payoutCanBeMarked, type InstalmentRow, type PayoutRow, type ProofRow } from "./records";
import * as rules from "./rules";
import { findPartner, showReferrer } from "./referrals";
import { endOtherSessions, type Account } from "./sessions";
import { first, mustFind, run, type Statement } from "./store";

const FIRST_CUSTOMER_NUMBER = 1001;

/** 100000 -> ₹1,00,000 */
const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const showDay = (day: string) => `${day.slice(8)} ${MONTHS[Number(day.slice(5, 7)) - 1]} ${day.slice(0, 4)}`;
const now = () => rules.clock.now().toISOString();

export const history = (actorId: number | null, customerId: number | null, text: string): Statement => [
    "INSERT INTO events (at, actor_id, customer_id, text) VALUES (?, ?, ?, ?)", now(), actorId, customerId, text,
];

// --- Checking what people type ------------------------------------------------------------

export function cleanMobile(raw: string): string {
    const digits = raw.replace(/[\s\-()]/g, "");
    if (/^(\+?91|0)?[6-9]\d{9}$/.test(digits)) return `+91${digits.slice(-10)}`;
    if (/^\+(?!91)[1-9]\d{7,14}$/.test(digits)) return digits;
    throw new ApiError("Please enter a valid mobile number.", 400, "mobile");
}

export function cleanTransactionId(raw: string): string {
    const value = raw.replace(/\s/g, "").toUpperCase();
    if (!/^[A-Z0-9/-]{6,40}$/.test(value)) {
        throw new ApiError("Please check the transaction ID. It has only letters and numbers.", 400, "transactionId");
    }
    return value;
}

/** How a payment was made, and its transaction ID or cheque number. */
export interface PaidWith {
    method: PaymentMethod;
    transactionId: string;
}

/** Someone who doesn't say how they paid sent a payment screenshot, so it gets the plan's own label. */
export function cleanPaidWith(kind: PlanKind, rawMethod: string, rawId: string): PaidWith {
    const method = methodsFor(kind).find((one) => one === (rawMethod || ONLINE_METHOD[kind]));
    if (!method) throw new ApiError("Please choose how it was paid.", 400, "method");
    if (method === "cash") return { method, transactionId: "" };
    if (method !== "cheque") return { method, transactionId: cleanTransactionId(rawId) };
    const transactionId = rawId.replace(/\s/g, "");
    if (!/^\d{6}$/.test(transactionId)) {
        throw new ApiError("Please check the cheque number. It has 6 digits.", 400, "transactionId");
    }
    return { method, transactionId };
}

export function cleanPlan(kind: unknown, amount: unknown): { kind: PlanKind; amount: number } {
    if (kind !== "card" && kind !== "income") throw new ApiError("Please choose a plan.", 400, "plan");
    if (typeof amount !== "number" || !rules.AMOUNTS[kind].includes(amount)) {
        throw new ApiError("Please choose an amount from the list.", 400, "amount");
    }
    return { kind, amount };
}

// --- Requests and accounts ------------------------------------------------------------------

interface RequestRow {
    id: number;
    name: string;
    mobile: string;
    kind: PlanKind;
    amount: number;
    account_id: number | null;
    partner_id: number | null;
}

/** Asking for the same thing again before the office answers changes nothing, except for a referral code that was left out. */
export async function requestPlan(
    kind: PlanKind, amount: number, name: string, mobile: string, { account, partnerId }: { account?: Account; partnerId?: number } = {},
): Promise<void> {
    const id = account?.id ?? null;
    const isSame = "status = 'new' AND mobile = ? AND kind = ? AND amount = ? AND name = ? AND account_id IS ?";
    const isNew = `NOT EXISTS (SELECT 1 FROM requests WHERE ${isSame})`;
    const same = [mobile, kind, amount, name, id];
    const statements: Statement[] = [];
    if (account) {
        statements.push([
            `INSERT INTO events (at, actor_id, customer_id, text) SELECT ?, ?, ?, ? WHERE ${isNew}`,
            now(), id, id, `Asked for ${rules.PLAN_NAME[kind]}, ${rupees(amount)}`, ...same,
        ]);
    }
    statements.push([
        `INSERT INTO requests (name, mobile, kind, amount, account_id, created_at) SELECT ?, ?, ?, ?, ?, ? WHERE ${isNew}`,
        name, mobile, kind, amount, id, now(), ...same,
    ]);
    if (partnerId) statements.push([`UPDATE requests SET partner_id = ? WHERE ${isSame}`, partnerId, ...same]);
    await run(...statements);
}

async function waitingRequest(id: number): Promise<RequestRow> {
    const request = await first<RequestRow>("SELECT * FROM requests WHERE id = ? AND status = 'new'", id);
    if (!request) throw alreadyChanged();
    return request;
}

const requestIsWaiting = (id: number) => mustFind("SELECT 1 FROM requests WHERE id = ? AND status = 'new'", id);

function planStart(request: RequestRow, chosenFirstDue: string | null): { bonus: number; dueDates: (string | null)[]; note: string } {
    if (request.kind === "income") return { bonus: 0, dueDates: [null], note: "" };
    const today = rules.today();
    const firstDue = chosenFirstDue ?? rules.defaultFirstDue(today);
    if (firstDue < rules.addDays(today, -31) || firstDue > rules.addDays(today, 92)) {
        throw new ApiError("The first due date should be within the next three months.", 400, "firstDue");
    }
    return {
        bonus: rules.cardBonus(request.amount),
        dueDates: rules.cardDueDates(firstDue),
        note: `, first payment due ${showDay(firstDue)}`,
    };
}

/** Starts the plan. Gives a password only when it made a new account. */
export async function approveRequest(admin: Account, requestId: number, firstDue: string | null, existingId: string) {
    const request = await waitingRequest(requestId);
    const { bonus, dueDates, note } = planStart(request, firstDue);
    let accountId = request.account_id;
    if (!accountId && existingId) {
        // An admin may add the plan to a customer who has the same mobile number.
        const same = await first<Account>(
            "SELECT * FROM accounts WHERE role = 'customer' AND login_id = ? AND mobile = ?", existingId, request.mobile,
        );
        if (!same) throw new ApiError("That customer has a different mobile number.");
        accountId = same.id;
    }

    const at = now();
    const password = accountId ? null : newPassword();
    const broughtBy = request.partner_id ? showReferrer(await findPartner(request.partner_id)) : null;
    const statements = [requestIsWaiting(requestId)];
    if (password) {
        statements.push(
            [
                `INSERT INTO accounts (login_id, role, name, mobile, password, must_change_password, created_at, partner_id)
                 SELECT 'SIRE-' || (COALESCE(MAX(CAST(SUBSTR(login_id, 6) AS INTEGER)), ${FIRST_CUSTOMER_NUMBER - 1}) + 1), 'customer', ?, ?, ?, ?, ?, ?
                 FROM accounts WHERE role = 'customer'`,
                request.name, request.mobile, await hashPassword(password),
                config().newPasswordAtFirstLogin ? 1 : 0, at, request.partner_id,
            ],
            [
                `INSERT INTO events (at, actor_id, customer_id, text)
                 SELECT ?, ?, id, 'Approved the account and made User ID ' || login_id || ? FROM accounts ORDER BY id DESC LIMIT 1`,
                at, admin.id, broughtBy ? `, came through ${broughtBy.name} (${broughtBy.code})` : "",
            ],
        );
    }
    const customer = "(SELECT account_id FROM requests WHERE id = ?)";
    statements.push(
        [
            "UPDATE requests SET status = 'approved', decided_at = ?, account_id = COALESCE(?, (SELECT MAX(id) FROM accounts)) WHERE id = ?",
            at, accountId, requestId,
        ],
        [`INSERT INTO plans (account_id, kind, amount, bonus, created_at) VALUES (${customer}, ?, ?, ?, ?)`, requestId, request.kind, request.amount, bonus, at],
        ...dueDates.map((dueOn, i): Statement => [
            "INSERT INTO instalments (plan_id, number, amount, due_on) VALUES ((SELECT MAX(id) FROM plans), ?, ?, ?)", i + 1, request.amount, dueOn,
        ]),
        [
            `INSERT INTO events (at, actor_id, customer_id, text) VALUES (?, ?, ${customer}, ?)`,
            at, admin.id, requestId, `Started ${rules.PLAN_NAME[request.kind]}, ${rupees(request.amount)}${note}`,
        ],
        [`SELECT * FROM accounts WHERE id = ${customer}`, requestId],
    );
    const account = (await run(...statements)).at(-1)![0] as Account;
    return { account, password };
}

export async function rejectRequest(admin: Account, requestId: number): Promise<void> {
    const request = await waitingRequest(requestId);
    await run(
        requestIsWaiting(requestId),
        ["UPDATE requests SET status = 'rejected', decided_at = ? WHERE id = ?", now(), requestId],
        history(admin.id, request.account_id, `Declined the request of ${request.name} for ${rules.PLAN_NAME[request.kind]}, ${rupees(request.amount)}`),
    );
}

/** A new password from the office. It also logs the customer out everywhere. */
export async function resetPassword(admin: Account, customer: Account): Promise<string> {
    const password = newPassword();
    await run(
        [
            "UPDATE accounts SET password = ?, must_change_password = ? WHERE id = ?",
            await hashPassword(password), config().newPasswordAtFirstLogin ? 1 : 0, customer.id,
        ],
        endOtherSessions(customer.id),
        history(admin.id, customer.id, "Made a new password for the customer"),
    );
    return password;
}

/** Says who brought the customer. No partner takes it off again. */
export async function setReferrer(admin: Account, customer: Account, partner: Referrer | null): Promise<void> {
    await run(
        ["UPDATE accounts SET partner_id = ? WHERE id = ?", partner?.id ?? null, customer.id],
        history(admin.id, customer.id, partner ? `Wrote down that ${partner.name} (${partner.code}) brought this customer` : "Took off who brought this customer"),
    );
}

export async function saveBank(actor: Account, customer: Account, details: { holder: string; bankName: string; number: string; ifsc: string }) {
    const number = details.number.replace(/\s/g, "");
    const ifsc = details.ifsc.replace(/\s/g, "").toUpperCase();
    if (!rules.ACCOUNT_NUMBER.test(number)) throw new ApiError("Please check the account number.", 400, "number");
    if (!rules.IFSC.test(ifsc)) {
        throw new ApiError("Please check the IFSC code. It has 11 letters and numbers.", 400, "ifsc");
    }
    const statements: Statement[] = [
        [
            `INSERT INTO banks (account_id, holder, bank_name, number, ifsc, updated_at) VALUES (?, ?, ?, ?, ?, ?)
             ON CONFLICT (account_id) DO UPDATE SET holder = excluded.holder, bank_name = excluded.bank_name,
             number = excluded.number, ifsc = excluded.ifsc, updated_at = excluded.updated_at`,
            customer.id, details.holder, details.bankName, number, ifsc, now(),
        ],
        history(actor.id, customer.id, `Saved the payout bank account: ${details.bankName}, ending ${number.slice(-4)}`),
    ];
    if (actor.role !== "admin") {
        // So that someone who gets hold of a customer's login can't redirect the payouts.
        if (await first("SELECT 1 FROM banks WHERE account_id = ?", customer.id)) {
            throw new ApiError("To change your bank account, please contact SIRE India.", 403);
        }
        statements.unshift(mustFind("SELECT 1 WHERE NOT EXISTS (SELECT 1 FROM banks WHERE account_id = ?)", customer.id));
    }
    await run(...statements);
}

// --- Money from the customer --------------------------------------------------------------

function label(kind: PlanKind, item: Pick<InstalmentRow, "number" | "amount">): string {
    return `${rules.PLAN_NAME[kind]}${kind === "card" ? ` Month ${item.number}` : ""}, ${rupees(item.amount)}`;
}

/** "Cash", "Cheque 000123" or "UPI ID 123456789012" */
const paidWith = ({ method, transactionId }: PaidWith) =>
    [METHOD_NAME[method], method !== "cheque" && transactionId && "ID", transactionId].filter(Boolean).join(" ");
const proofPaidWith = (proof: ProofRow) => paidWith({ method: proof.method, transactionId: proof.transaction_id });

/** Writes down a payment, from the customer or from the office. It counts only after an admin has checked it. */
export async function sendProof(actor: Account, customerId: number, kind: PlanKind, item: InstalmentRow, paid: PaidWith, image: Uint8Array | null) {
    const byOffice = actor.role === "admin";
    const proofId = "(SELECT MAX(id) FROM proofs)";
    const statements: Statement[] = [
        mustFind("SELECT 1 FROM instalments WHERE id = ? AND status = 'due'", item.id),
        ["UPDATE instalments SET status = 'pending' WHERE id = ?", item.id],
        [
            "INSERT INTO proofs (instalment_id, method, transaction_id, by_office, sent_at) VALUES (?, ?, ?, ?, ?)",
            item.id, paid.method, paid.transactionId, byOffice ? 1 : 0, now(),
        ],
    ];
    if (image) statements.push([`INSERT INTO screenshots (proof_id, image) VALUES (${proofId}, unhex(?))`, Buffer.from(image).toString("hex")]);
    statements.push(
        history(actor.id, customerId, `${byOffice ? "Added a payment" : "Sent proof"} for ${label(kind, item)}, ${paidWith(paid)}`),
        [`SELECT ${proofId} AS id`],
    );
    return ((await run(...statements)).at(-1)![0] as { id: number }).id;
}

async function proofThatIs(status: ProofRow["status"], proofId: number): Promise<ProofRow> {
    const proof = await findProof(proofId);
    if (proof?.status !== status) throw alreadyChanged();
    return proof;
}

/** Moves a proof and its payment on together, only if the proof is still as the admin saw it. */
const decideProof = (proof: ProofRow, status: ProofRow["status"], payment: InstalmentRow["status"], reason = ""): Statement[] => [
    mustFind("SELECT 1 FROM proofs WHERE id = ? AND status = ?", proof.id, proof.status),
    ["UPDATE proofs SET status = ?, reason = ?, decided_at = ? WHERE id = ?", status, reason, status === "pending" ? null : now(), proof.id],
    ["UPDATE instalments SET status = ? WHERE id = ?", payment, proof.instalment_id],
];

export async function acceptProof(admin: Account, proofId: number, chosenDay: string | null): Promise<void> {
    const proof = await proofThatIs("pending", proofId);
    const statements = decideProof(proof, "accepted", "done");
    let note = "";
    if (proof.kind === "income") {
        const receivedOn = chosenDay ?? rules.indiaTime(proof.sent_at).slice(0, 10);
        if (receivedOn > rules.today() || receivedOn < rules.addDays(rules.today(), -92)) {
            throw new ApiError("Please check the date the money was received.", 400, "receivedOn");
        }
        statements.push(
            ["UPDATE plans SET started_on = ? WHERE id = ?", receivedOn, proof.plan_id],
            ...rules.incomePayouts(proof.amount, receivedOn).map(({ number, amount, dueOn }): Statement => [
                "INSERT INTO payouts (plan_id, number, amount, due_on) VALUES (?, ?, ?, ?)", proof.plan_id, number, amount, dueOn,
            ]),
        );
        note = `, received ${showDay(receivedOn)}`;
    }
    await run(...statements, history(admin.id, proof.account_id, `Marked done: ${label(proof.kind, proof)}, ${proofPaidWith(proof)}${note}`));
}

export async function rejectProof(admin: Account, proofId: number, reason: string): Promise<void> {
    const proof = await proofThatIs("pending", proofId);
    await run(
        ...decideProof(proof, "rejected", "due", reason),
        history(admin.id, proof.account_id, `Sent back: ${label(proof.kind, proof)}, ${proofPaidWith(proof)}. Reason: ${reason}`),
    );
}

/** Puts a payment that was marked done by mistake back to verification pending. */
export async function undoAccept(admin: Account, proofId: number, reason: string): Promise<void> {
    const proof = await proofThatIs("accepted", proofId);
    const statements = decideProof(proof, "pending", "pending");
    if (proof.kind === "income") {
        const paidOut = "SELECT 1 FROM payouts WHERE plan_id = ? AND paid_on IS NOT NULL";
        if (await first(paidOut, proof.plan_id)) {
            throw new ApiError("A payout of this plan is already marked as paid. Undo that first.", 409);
        }
        statements.push(
            mustFind(`SELECT 1 WHERE NOT EXISTS (${paidOut})`, proof.plan_id),
            ["DELETE FROM payouts WHERE plan_id = ?", proof.plan_id],
            ["UPDATE plans SET started_on = NULL WHERE id = ?", proof.plan_id],
        );
    }
    await run(...statements, history(admin.id, proof.account_id, `Undid 'marked done': ${label(proof.kind, proof)}. Reason: ${reason}`));
}

// --- Money to the customer ------------------------------------------------------------------

async function findPayout(id: number): Promise<PayoutRow & { account_id: number }> {
    const payout = await first<PayoutRow & { account_id: number }>(
        "SELECT o.*, p.account_id FROM payouts o JOIN plans p ON p.id = o.plan_id WHERE o.id = ?", id,
    );
    if (!payout) throw notFound();
    return payout;
}

export async function markPayoutPaid(admin: Account, payoutId: number, rawId: string): Promise<void> {
    const transactionId = cleanTransactionId(rawId);
    const payout = await findPayout(payoutId);
    if (payout.paid_on) throw alreadyChanged();
    if (!payoutCanBeMarked(payout)) throw new ApiError(`This payout is not due until ${showDay(payout.due_on)}.`);
    const used = await first<{ name: string; number: number }>(
        `SELECT a.name, o.number FROM payouts o JOIN plans p ON p.id = o.plan_id JOIN accounts a ON a.id = p.account_id
         WHERE o.transaction_id = ?`,
        transactionId,
    );
    if (used) throw new ApiError(`This ID is already used for ${used.name}, Month ${used.number}.`, 400, "transactionId");
    await run(
        mustFind("SELECT 1 FROM payouts WHERE id = ? AND paid_on IS NULL", payoutId),
        ["UPDATE payouts SET paid_on = ?, transaction_id = ? WHERE id = ?", rules.today(), transactionId, payoutId],
        history(admin.id, payout.account_id, `Paid out Month ${payout.number}, ${rupees(payout.amount)}, ID ${transactionId}`),
    );
}

export async function undoPayoutPaid(admin: Account, payoutId: number, reason: string): Promise<void> {
    const payout = await findPayout(payoutId);
    if (!payout.paid_on) throw alreadyChanged();
    await run(
        mustFind("SELECT 1 FROM payouts WHERE id = ? AND paid_on IS NOT NULL", payoutId),
        ["UPDATE payouts SET paid_on = NULL, transaction_id = '' WHERE id = ?", payoutId],
        history(admin.id, payout.account_id, `Undid 'paid' for payout Month ${payout.number}, ID ${payout.transaction_id}. Reason: ${reason}`),
    );
}
