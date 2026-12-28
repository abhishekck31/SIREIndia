/** npm run seed: fills an empty database on this computer with made-up customers, as on 11 Feb 2027. */

import sharp from "sharp";
import { config } from "../../lib/portal/server/config";
import { hashPassword } from "../../lib/portal/server/passwords";
import { clock } from "../../lib/portal/server/rules";
import type { InstalmentRow } from "../../lib/portal/server/records";
import * as services from "../../lib/portal/server/services";
import type { Account } from "../../lib/portal/server/sessions";
import { first, rows, run } from "../../lib/portal/server/store";
import type { PlanKind } from "../../lib/portal/api";

const PASSWORD = "sample-demo-123";
const CARD: [name: string, amount: number, paid: number][] = [
    ["Ramesh K.", 5000, 2], ["Lakshmi S.", 2000, 2], ["Manjunath B.", 1000, 1], ["Savitha R.", 10000, 2], ["Basavaraj H.", 3000, 1],
];
const INCOME: [name: string, amount: number, day: number][] = [
    ["Suma N.", 200000, 11], ["Girish P.", 500000, 5], ["Naveen S.", 1000000, 8], ["Kavitha M.", 100000, 18],
];

const on = (day: string) => (clock.now = () => new Date(`${day}T10:30:00+05:30`));
const date = (month: number, day: number) => `2027-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
const lastId = async (table: string) => (await first<{ id: number }>(`SELECT MAX(id) AS id FROM ${table}`))!.id;

function sampleScreenshot(amount: number, transactionId: string): Promise<Buffer> {
    const line = (y: number, size: number, words: string, color = "#0f172a") =>
        `<text x="360" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle" font-family="sans-serif">${words}</text>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><rect width="720" height="1280" fill="#f8fafc"/>
        <rect width="720" height="130" fill="#334155"/>${line(80, 34, "SAMPLE PAYMENT", "white")}
        <circle cx="360" cy="280" r="70" fill="#16a34a"/><path d="M325 282l27 26 46-54" stroke="white" stroke-width="12" fill="none"/>
        ${line(440, 44, "Payment successful")}${line(560, 84, `₹${amount.toLocaleString("en-IN")}`)}
        ${line(730, 32, "Paid to: SIRE India (Sample)")}${line(810, 32, `Transaction ID: ${transactionId}`)}
        ${line(1160, 40, "NOT A REAL PAYMENT")}</svg>`;
    return sharp(Buffer.from(svg)).png().toBuffer();
}

async function main() {
    if (!config().isLocal) throw new Error("Sample customers are only for a database on your own computer.");
    if (await first("SELECT 1 FROM accounts")) throw new Error("The database already has accounts. Use an empty one.");
    const password = await hashPassword(PASSWORD);
    await run(["INSERT INTO accounts (login_id, role, name, password, created_at) VALUES ('office', 'admin', 'Office', ?, ?)", password, `${date(1, 1)}T00:00:00Z`]);
    const admin = (await first<Account>("SELECT * FROM accounts"))!;

    async function start(name: string, kind: PlanKind, amount: number, day: string) {
        on(day);
        await services.requestPlan(kind, amount, name, "+919999999999");
        const { account } = await services.approveRequest(admin, await lastId("requests"), null, "");
        await run(["UPDATE accounts SET password = ?, must_change_password = 0 WHERE id = ?", password, account.id]);
        const planId = await lastId("plans");
        const instalments = await rows<InstalmentRow>("SELECT * FROM instalments WHERE plan_id = ? ORDER BY number", planId);
        return { account, planId, instalments };
    }

    async function pay(customer: Account, kind: PlanKind, item: InstalmentRow, day: string, accept = true) {
        on(day);
        const transactionId = `SAMPLE${day.replaceAll("-", "")}${customer.login_id.slice(-2)}`;
        const shot = await sampleScreenshot(item.amount, transactionId);
        await services.sendProof(customer, kind, item, transactionId, new Blob([new Uint8Array(shot)]));
        if (accept) await services.acceptProof(admin, await lastId("proofs"), day);
    }

    for (const [name, amount, paid] of CARD) {
        const { account, instalments } = await start(name, "card", amount, date(1, 3));
        for (let i = 0; i < paid; i++) await pay(account, "card", instalments[i], date(1 + i, 5));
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
    await services.requestPlan("card", 5000, "Prakash M.", "+919999999997");
    console.log(`Ready. Admin "office", customers SIRE-1001 to SIRE-1009, password "${PASSWORD}".`);
}

main().catch((problem: Error) => {
    console.error(problem.message);
    process.exitCode = 1;
});
