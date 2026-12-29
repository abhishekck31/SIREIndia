import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { unstable_splitSqlQuery as splitSql } from "wrangler";
import type { Partner } from "../../lib/portal/types";
import { admin, count, customer, first, freshDatabase, run, Visitor } from "./setup";

freshDatabase();

const RAVI = { kind: "employee", name: "Ravi Kumar", mobile: "9999999981", aadhaarLast4: "0001" };
const add = async (changes: object = {}): Promise<Partner> => (await admin.post("admin/partners", { ...RAVI, ...changes })).partner;

/** Asks for an account with a referral code, and has it approved. */
async function join(referral: string, name = "Ramesh K.", mobile = "9999999999") {
    await new Visitor().post("requests", { name, mobile, plan: "card", amount: 5000, referral });
    const { id } = (await first<{ id: number }>("SELECT MAX(id) AS id FROM requests"))!;
    return (await admin.post(`admin/requests/${id}/approve`)) as { customer: { id: string }; password: string };
}

test("a code brings a customer from Create Account to the partner's count", async () => {
    const ravi = await add();
    assert.match(ravi.code, /^RAVI[2-9]{4}$/);
    assert.deepEqual([ravi.customers, ravi.paying], [0, 0]);

    await new Visitor().post("requests", { name: "Ramesh K.", mobile: "9999999999", plan: "card", amount: 5000, referral: ` ${ravi.code.toLowerCase()} ` });
    const [request] = (await admin.get("admin/requests")).requests;
    assert.deepEqual(request.referredBy, { id: ravi.id, name: "Ravi Kumar", code: ravi.code });
    const made = await admin.post(`admin/requests/${request.id}/approve`);

    const page = await admin.get(`admin/customers/${made.customer.id}`);
    assert.equal(page.referredBy.code, ravi.code);
    assert.equal(page.history.at(-1).text, `Approved the account and made User ID SIRE-1001, came through Ravi Kumar (${ravi.code})`);

    const visitor = new Visitor();
    await visitor.post("login", { id: made.customer.id, password: made.password });
    await visitor.post("password", { current: made.password, new: "my-own-secret" });
    const proof = await visitor.pay((await visitor.months())[0].id);
    assert.equal((await admin.get("admin/partners")).partners[0].paying, 0);
    await admin.post(`admin/payments/${proof}/accept`);
    const { partner, customers } = await admin.get(`admin/partners/${ravi.id}`);
    assert.deepEqual([partner.customers, partner.paying], [1, 1]);
    assert.deepEqual(customers.map((row: { customer: { name: string }; paid: number }) => [row.customer.name, row.paid]), [["Ramesh K.", 1]]);
    assert.ok(!JSON.stringify(await visitor.get("dashboard")).includes(ravi.code), "a customer's page says nothing about the partner");
});

test("a customer with two plans counts once, and those with the most customers come first", async () => {
    await add();
    const meena = await add({ kind: "partner", name: "Meena Shetty", mobile: "9999999982" });
    const { customer: made } = await join(meena.code);
    await new Visitor().post("requests", { name: "Ramesh K.", mobile: "9999999999", plan: "income", amount: 100000 });
    const [request] = (await admin.get("admin/requests")).requests;
    await admin.post(`admin/requests/${request.id}/approve`, { existingId: made.id });
    const { partners } = await admin.get("admin/partners");
    assert.deepEqual(partners.map((partner: Partner) => [partner.name, partner.customers]), [["Meena Shetty", 1], ["Ravi Kumar", 0]]);
    assert.equal((await admin.get(`admin/partners/${meena.id}`)).customers.length, 2);
});

test("a wrong code is refused, and no code is fine", async () => {
    const ask = { name: "Ramesh K.", mobile: "9999999999", plan: "card", amount: 5000 };
    await new Visitor().post("requests", { ...ask, referral: "NOBODY22" }, 400);
    assert.equal(await count("requests"), 0);
    await new Visitor().post("requests", ask);
    // The code was left out, so the customer sends it again.
    const ravi = await add();
    await new Visitor().post("requests", { ...ask, referral: ravi.code });
    const { requests } = await admin.get("admin/requests");
    assert.deepEqual(requests.map((request: { referredBy: { code: string } }) => request.referredBy.code), [ravi.code]);
});

test("the office can write down or take off who brought a customer", async () => {
    const ravi = await add();
    const { loginId } = await customer();
    const referrer = async () => (await admin.get(`admin/customers/${loginId}`)).referredBy;
    assert.equal(await referrer(), null);
    await admin.post(`admin/customers/${loginId}/referrer`, { code: "NOBODY22" }, 400);
    await admin.post(`admin/customers/${loginId}/referrer`, { code: ravi.code });
    assert.equal((await referrer()).name, "Ravi Kumar");
    await admin.post(`admin/customers/${loginId}/referrer`, { code: "" });
    assert.equal(await referrer(), null);
});

test("one mobile number has one code, and the code stays when details change", async () => {
    const ravi = await add();
    await admin.post("admin/partners", { ...RAVI, name: "Someone" }, 400);
    await admin.post(`admin/partners/${ravi.id}`, { ...RAVI, kind: "partner", name: "Ravi K. Kumar" });
    const { partner } = await admin.get(`admin/partners/${ravi.id}`);
    assert.deepEqual([partner.code, partner.name, partner.kind], [ravi.code, "Ravi K. Kumar", "partner"]);
    assert.match((await add({ name: "ರವಿ", mobile: "9999999983" })).code, /^SIRE[2-9]{4}$/);
    await admin.post("admin/partners/99", RAVI, 404);
});

test("only the last four Aadhaar digits are taken", async () => {
    for (const aadhaarLast4 of ["000000000001", "0000 0000 0001", "12", "12a4", ""]) {
        await admin.post("admin/partners", { ...RAVI, aadhaarLast4 }, 400);
    }
    assert.equal(await count("partners"), 0);
    await admin.post("admin/partners", { ...RAVI, kind: "owner" }, 400);
});

test("a database from before keeps its customers and can take codes", async () => {
    const { loginId } = await customer();
    await run(
        ["DROP INDEX accounts_partner"], ["ALTER TABLE accounts DROP COLUMN partner_id"], ["ALTER TABLE requests DROP COLUMN partner_id"], ["DROP TABLE partners"],
    );
    const file = readFileSync(new URL("../changes/2026-12-29-referral-codes.sql", import.meta.url).pathname, "utf8");
    await run(...splitSql(file).map((sql): [string] => [sql]));
    const page = await admin.get(`admin/customers/${loginId}`);
    assert.deepEqual([page.customer.name, page.referredBy, page.plans.length], ["Ramesh K.", null, 1]);
    const { code } = await add();
    await admin.post(`admin/customers/${loginId}/referrer`, { code });
    assert.equal((await admin.get("admin/partners")).partners[0].customers, 1);
});
