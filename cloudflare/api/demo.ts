/** Made-up customers for the test address, as they would look on 11 February 2027. */

import type { PartnerKind, PaymentMethod, PlanKind } from "../../lib/portal/types";
import sampleScreenshot from "../demo/sample-payment.avif";
import { config } from "./config";
import { ApiError, notFound } from "./errors";
import { hashPassword } from "./passwords";
import type { InstalmentRow } from "./records";
import * as referrals from "./referrals";
import { clock } from "./rules";
import * as services from "./services";
import { startSession, type Account } from "./sessions";
import { first, rows, run } from "./store";

/** Known to everyone, because nothing on the test address is real. */
const PASSWORD = "sample-demo-123";
const CARD: [name: string, amount: number, paid: number][] = [
    ["Ramesh K.", 5000, 2], ["Lakshmi S.", 2000, 2], ["Manjunath B.", 1000, 1], ["Savitha R.", 10000, 2], ["Basavaraj H.", 3000, 1],
];
const INCOME: [name: string, amount: number, day: number][] = [
    ["Suma N.", 200000, 11], ["Girish P.", 500000, 5], ["Naveen S.", 1000000, 8], ["Kavitha M.", 100000, 18],
];

/** Those who paid the second month at the office. */
const OTHERWISE: Record<string, PaymentMethod> = { "Lakshmi S.": "cash", "Savitha R.": "cheque" };

/** Who brings customers, with their made-up codes and the customers they brought. */
const PARTNERS: [name: string, kind: PartnerKind, code: string, brought: string[]][] = [
    ["Ravi Kumar", "employee", "RAVI4827", ["Ramesh K.", "Savitha R.", "Girish P."]],
    ["Meena Shetty", "partner", "MEENA3659", ["Suma N.", "Manjunath B."]],
    ["Arjun Gowda", "partner", "ARJUN7294", []],
];

/** Who can be opened without a password on the page below. */
const OPEN: Record<string, { login: string; label: string; page: string }> = {
    card: { login: "SIRE-1001", label: "Open as a Card Scheme customer", page: "/dashboard" },
    income: { login: "SIRE-1006", label: "Open as a Monthly Income Plan customer", page: "/dashboard" },
    office: { login: "office", label: "Open as the office", page: "/admin/payments" },
};

/**
 * Only the test address may show made-up customers and open them without a password. The address
 * is checked too, so a wrong setting on the real site can't open it.
 */
export function demoOnly(url: URL) {
    if (!config().demoNow || !/^(sireindia-test\.|localhost$)/.test(url.hostname)) throw notFound();
}

const on = (day: string) => (clock.pretend = `${day}T10:30:00+05:30`);
const date = (month: number, day: number) => `2027-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
const lastId = async (table: string) => (await first<{ id: number }>(`SELECT MAX(id) AS id FROM ${table}`))!.id;

export async function addSampleCustomers() {
    if (await first("SELECT 1 FROM accounts")) throw new ApiError("The database already has accounts.", 409);
    const password = await hashPassword(PASSWORD);
    await run(["INSERT INTO accounts (login_id, role, name, password, created_at) VALUES ('office', 'admin', 'Office', ?, ?)", password, `${date(1, 1)}T00:00:00Z`]);
    const admin = (await first<Account>("SELECT * FROM accounts"))!;

    async function start(name: string, kind: PlanKind, amount: number, day: string) {
        on(day);
        const partner = PARTNERS.findIndex(([, , , brought]) => brought.includes(name)) + 1;
        await services.requestPlan(kind, amount, name, "+919999999999", { partnerId: partner || undefined });
        const { account } = await services.approveRequest(admin, await lastId("requests"), null, "");
        await run(["UPDATE accounts SET password = ?, must_change_password = 0 WHERE id = ?", password, account.id]);
        const planId = await lastId("plans");
        const instalments = await rows<InstalmentRow>("SELECT * FROM instalments WHERE plan_id = ? ORDER BY number", planId);
        return { account, planId, instalments };
    }

    async function pay(customer: Account, kind: PlanKind, item: InstalmentRow, day: string, accept = true, method?: PaymentMethod) {
        on(day);
        const paid = services.cleanPaidWith(kind, method ?? "", method === "cheque" ? "000123" : `SAMPLE${day.replaceAll("-", "")}${customer.login_id.slice(-2)}`);
        await services.sendProof(method ? admin : customer, customer.id, kind, item, paid, method ? null : new Uint8Array(sampleScreenshot));
        if (accept) await services.acceptProof(admin, await lastId("proofs"), day);
    }

    try {
        on(date(1, 2));
        for (const [i, [name, kind, code]] of PARTNERS.entries()) {
            const { id } = await referrals.addPartner(admin, { name, kind, mobile: `+91999999998${i}`, aadhaarLast4: "0000" });
            await run(["UPDATE partners SET code = ? WHERE id = ?", code, id]);
        }
        for (const [name, amount, paid] of CARD) {
            const { account, instalments } = await start(name, "card", amount, date(1, 3));
            for (let i = 0; i < paid; i++) await pay(account, "card", instalments[i], date(1 + i, 5), true, i ? OTHERWISE[name] : undefined);
            if (name === "Basavaraj H.") await pay(account, "card", instalments[1], date(2, 10), false);
        }
        for (const [name, amount, day] of INCOME) {
            const { account, planId, instalments } = await start(name, "income", amount, date(1, day));
            await services.saveBank(account, account, { holder: name, bankName: "Sample Bank", number: "000000001234", ifsc: "SMPL0000000" });
            await pay(account, "income", instalments[0], date(1, day));
            if (day < 11) {
                on(date(2, day));
                const payout = await first<{ id: number }>("SELECT id FROM payouts WHERE plan_id = ? AND number = 1", planId);
                await services.markPayoutPaid(admin, payout!.id, `SAMPLE${date(2, day).replaceAll("-", "")}01`);
            }
        }
        on(date(2, 11));
        await services.requestPlan("income", 200000, "Anitha V.", "+919999999998");
        await services.requestPlan("card", 5000, "Prakash M.", "+919999999997", { partnerId: 1 });
    } finally {
        clock.pretend = "";
    }
    return { ok: true, admin: "office", customers: "SIRE-1001 to SIRE-1009", password: PASSWORD };
}

/** Starts a session for one of the made-up people, without a password. */
export async function openSample(who: unknown) {
    const sample = typeof who === "string" && Object.hasOwn(OPEN, who) ? OPEN[who] : undefined;
    const account = sample && (await first<Account>("SELECT * FROM accounts WHERE login_id = ?", sample.login));
    if (!account) throw notFound();
    return { session: await startSession(account.id), page: sample.page };
}

/** One page with a button for each side, so that anyone checking the test address can look around. */
export async function demoPage() {
    const filled = Boolean(await first("SELECT 1 FROM accounts"));
    const buttons = filled
        ? Object.entries(OPEN).map(([who, { label }]) => `<button data-path="demo/open" data-who="${who}">${label}</button>`)
        : ['<button data-path="demo" data-who="">Add the made-up customers</button>'];
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Test site | SIRE India</title>
<style>
body { font: 16px/1.5 system-ui, sans-serif; max-width: 26rem; margin: 0 auto; padding: 3rem 1.25rem; color: #1c1917 }
h1 { font-size: 1.6rem; margin: 0 }
button { display: block; width: 100%; margin: .75rem 0; padding: 1rem; font: inherit; font-weight: 600; color: #fff; background: #000; border: 0; border-radius: .75rem; cursor: pointer }
button:disabled { opacity: .5 }
</style></head><body>
<h1>SIRE India test site</h1>
<p>Every person and payment here is made up. Please don't send real money or real details.</p>
${buttons.join("\n")}
<p role="alert"></p>
<script>
document.addEventListener("click", async ({ target }) => {
    const { path, who } = target.dataset;
    if (!path) return;
    target.disabled = true;
    await fetch("/api/portal/me");
    const token = document.cookie.match(/sire_csrf=([^;]+)/)[1];
    const response = await fetch("/api/portal/" + path, { method: "POST", body: JSON.stringify({ who }), headers: { "X-CSRFToken": token } });
    const answer = await response.json();
    if (response.ok) return answer.page ? location.assign(answer.page) : location.reload();
    document.querySelector("[role=alert]").textContent = answer.error;
    target.disabled = false;
});
</script></body></html>`;
    return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Frame-Options": "DENY" } });
}
