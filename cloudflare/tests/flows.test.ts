import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { unstable_splitSqlQuery as splitSql } from "wrangler";
import type { Payout, Proof } from "../../lib/portal/types";
import { admin, change, count, customer, first, freshDatabase, goTo, picture, run, Visitor } from "./setup";

freshDatabase();

const changes = splitSql(readFileSync(new URL("../changes/2026-12-29-payment-methods.sql", import.meta.url).pathname, "utf8"));

const payoutIds = async () => (await run(["SELECT id FROM payouts ORDER BY number"]))[0].map((row) => (row as { id: number }).id);

describe("Card Scheme", () => {
    test("from an account to a payment marked done", async () => {
        const { visitor, loginId } = await customer();
        assert.equal(loginId, "SIRE-1001");
        let months = await visitor.months();
        assert.deepEqual([months[0].dueOn, months[1].dueOn, months.at(-1)!.dueOn], ["2027-01-05", "2027-02-05", "2027-09-05"]);
        assert.deepEqual(months.slice(0, 3).map((m) => m.status), ["due", "upcoming", "upcoming"]);
        assert.deepEqual(months.map((m) => m.canPay), [true, ...Array(8).fill(false)]);

        const proof = await visitor.pay(months[0].id);
        [months[0]] = await visitor.months();
        assert.deepEqual([months[0].status, months[0].transactionId], ["pending", "123456789012"]);
        const { waiting } = await admin.get("admin/payments");
        assert.deepEqual([waiting.length, waiting[0].customer.name, waiting[0].amount, waiting[0].month], [1, "Ramesh K.", 5000, 1]);
        assert.equal(waiting[0].sentAt, "2027-01-03T10:30:00+05:30");

        await admin.post(`admin/payments/${proof}/accept`);
        months = await visitor.months();
        assert.deepEqual(months.slice(0, 3).map((m) => m.status), ["done", "next", "upcoming"]);
        const { history } = await admin.get(`admin/customers/${loginId}`);
        assert.deepEqual([history[0].by, history[0].text], ["Owner", "Marked done: Card Scheme Month 1, ₹5,000, UPI ID 123456789012"]);
        assert.equal(history.at(-1).text, "Approved the account and made User ID SIRE-1001");
    });

    test("a wrong payment is sent back and can be sent again", async () => {
        const { visitor } = await customer();
        const [month] = await visitor.months();
        const proof = await visitor.pay(month.id);
        await admin.post(`admin/payments/${proof}/reject`, {}, 400);
        await admin.post(`admin/payments/${proof}/reject`, { reason: "Only ₹500 arrived" });
        const [back] = await visitor.months();
        assert.deepEqual([back.status, back.reason, back.canPay], ["sentBack", "Only ₹500 arrived", true]);
        const again = await visitor.pay(month.id, "999999999999");
        await admin.post(`admin/payments/${again}/accept`);
        assert.equal((await visitor.months())[0].status, "done");
    });

    test("a payment counts once", async () => {
        const { visitor } = await customer();
        const [month] = await visitor.months();
        const proof = await visitor.pay(month.id);
        await visitor.pay(month.id, undefined, 409);
        assert.equal(await count("screenshots"), 1);
        await admin.post(`admin/payments/${proof}/accept`);
        await admin.post(`admin/payments/${proof}/accept`, {}, 409);
        await admin.post(`admin/payments/${proof}/reject`, { reason: "Late press" }, 409);
    });

    test("late months show overdue and can all be paid", async () => {
        const { visitor } = await customer();
        goTo("2027-02-20");
        const months = await visitor.months();
        assert.deepEqual(months.slice(0, 3).map((m) => [m.status, m.canPay]), [["overdue", true], ["overdue", true], ["upcoming", false]]);
        const [row] = (await admin.get("admin/customers")).customers;
        assert.deepEqual([row.month, row.status, row.paid], [1, "overdue", 0]);
    });

    test("a far month can't be paid yet", async () => {
        const { visitor } = await customer();
        await visitor.get(`pay/${(await visitor.months())[4].id}`, 409);
    });

    test("undo puts a payment back to pending", async () => {
        const { visitor } = await customer();
        const proof = await visitor.pay((await visitor.months())[0].id);
        await admin.post(`admin/payments/${proof}/accept`);
        await admin.post(`admin/payments/${proof}/undo`, { reason: "Pressed by mistake" });
        assert.equal((await visitor.months())[0].status, "pending");
    });

    test("the admin is told when a transaction ID was used before", async () => {
        const { visitor: ramesh } = await customer();
        const { visitor: lakshmi } = await customer("Lakshmi S.", "card", 5000, "9999999998");
        await ramesh.pay((await ramesh.months())[0].id);
        const copy = await lakshmi.pay((await lakshmi.months())[0].id);
        const { alsoUsedFor } = await admin.get(`admin/payments/${copy}`);
        assert.deepEqual(alsoUsedFor.map((used: { customer: { name: string } }) => used.customer.name), ["Ramesh K."]);
    });
});

describe("Monthly Income Plan", () => {
    async function start() {
        const { visitor } = await customer("Suma N.", "income", 200000);
        goTo("2027-01-11");
        return { visitor, proof: await visitor.pay((await visitor.months())[0].id, "UTR2027011101") };
    }
    const payouts = async (visitor: Visitor): Promise<Payout[]> => (await visitor.get("dashboard")).plans[0].payouts;

    test("from one payment to a paid payout", async () => {
        const { visitor, proof } = await start();
        assert.deepEqual(await payouts(visitor), []);
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-12" }, 400);
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-11" });
        const [plan] = (await visitor.get("dashboard")).plans;
        assert.equal(plan.startedOn, "2027-01-11");
        assert.equal(plan.payouts.length, 20);
        assert.deepEqual([plan.payouts[0].dueOn, plan.payouts[0].amount], ["2027-02-11", 14400]);
        assert.deepEqual([plan.payouts[19].dueOn, plan.payouts[19].amount], ["2028-09-11", 22000]);
        assert.equal(plan.payouts.reduce((sum: number, payout: Payout) => sum + payout.amount, 0), 364000);

        goTo("2027-02-11");
        const due = (await admin.get("admin/payouts")).payouts;
        assert.deepEqual(due.map((p: Payout) => [p.status, p.canMark]), [["dueToday", true]]);
        await admin.post(`admin/payouts/${due[0].id}/paid`, { transactionId: "UTR2027021101" });
        await admin.post(`admin/payouts/${due[0].id}/paid`, { transactionId: "UTR2027021102" }, 409);
        const after = await payouts(visitor);
        assert.deepEqual(after.slice(0, 3).map((p) => p.status), ["paid", "next", "upcoming"]);
        assert.equal(after[0].transactionId, "UTR2027021101");
    });

    test("unpaid payouts stay on the list next month", async () => {
        const { proof } = await start();
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-11" });
        goTo("2027-03-02");
        const due = (await admin.get("admin/payouts")).payouts;
        assert.deepEqual(due.map((p: Payout) => [p.month, p.status]), [[1, "overdue"], [2, "upcoming"]]);
        const april = (await admin.get("admin/payouts?month=2027-04")).payouts;
        assert.deepEqual(april.map((p: Payout) => p.month), [3]);
    });

    test("one bank transfer can't pay two payouts, or an early one", async () => {
        const { proof } = await start();
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-11" });
        const [one, two] = await payoutIds();
        await admin.post(`admin/payouts/${one}/paid`, { transactionId: "UTR2027021101" }, 400);
        goTo("2027-03-11");
        await admin.post(`admin/payouts/${one}/paid`, { transactionId: "UTR2027021101" });
        await admin.post(`admin/payouts/${two}/paid`, { transactionId: "utr2027021101" }, 400);
    });

    test("undoing a received payment removes the list, unless a payout was made", async () => {
        const { proof } = await start();
        await admin.post(`admin/payments/${proof}/accept`);
        await admin.post(`admin/payments/${proof}/undo`, { reason: "Wrong customer" });
        assert.deepEqual([await count("payouts"), await count("plans", "started_on IS NULL")], [0, 1]);
        await admin.post(`admin/payments/${proof}/accept`);
        goTo("2027-02-11");
        const [one] = await payoutIds();
        await admin.post(`admin/payouts/${one}/paid`, { transactionId: "UTR2027021101" });
        await admin.post(`admin/payments/${proof}/undo`, { reason: "Too late" }, 409);
        assert.equal(await count("payouts"), 20);
        await admin.post(`admin/payouts/${one}/undo`, { reason: "Transfer failed" });
        assert.equal(await count("payouts", "paid_on IS NOT NULL"), 0);
    });

    test("when payouts start is a setting", async () => {
        change({ PAYOUT_START_MONTHS: "2" });
        const { proof } = await start();
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-11" });
        assert.equal((await first<{ due_on: string }>("SELECT due_on FROM payouts WHERE number = 1"))!.due_on, "2027-03-11");
    });
});

describe("Ways to pay", () => {
    test("a screenshot gets its plan's label by itself", async () => {
        const { visitor: card } = await customer();
        const { visitor: income } = await customer("Suma N.", "income", 200000);
        await card.pay((await card.months())[0].id);
        await income.pay((await income.months())[0].id, "UTR2027010301");
        const { waiting } = await admin.get("admin/payments");
        assert.deepEqual(waiting.map((p: Proof) => [p.method, p.hasPicture, p.byOffice]), [["upi", true, false], ["bank", true, false]]);
        assert.equal((await card.months())[0].method, "upi");
    });

    test("a customer can write down cash or a cheque, and it counts only after the check", async () => {
        const { visitor, loginId } = await customer();
        const [one, two] = await visitor.months();
        const cash = await visitor.payOtherwise(`pay/${one.id}`, "cash");
        assert.deepEqual([(await visitor.months())[0].status, (await visitor.months())[0].method], ["pending", "cash"]);
        await admin.post(`admin/payments/${cash}/accept`);
        assert.equal((await visitor.months())[0].status, "done");

        await visitor.payOtherwise(`pay/${two.id}`, "cheque", "12345", 400);
        await visitor.payOtherwise(`pay/${two.id}`, "cheque", "", 400);
        await visitor.payOtherwise(`pay/${two.id}`, "card", "123456", 400);
        await visitor.payOtherwise(`pay/${two.id}`, "upi", "123456789012", 400); // UPI still needs its screenshot.
        const cheque = await visitor.payOtherwise(`pay/${two.id}`, "cheque", "000123", 200, await picture());
        const { payment } = await admin.get(`admin/payments/${cheque}`);
        assert.deepEqual([payment.method, payment.transactionId, payment.hasPicture], ["cheque", "000123", true]);
        await admin.post(`admin/payments/${cheque}/reject`, { reason: "The cheque came back" });
        assert.deepEqual([(await visitor.months())[1].status, (await visitor.months())[1].method], ["sentBack", null]);
        const { history } = await admin.get(`admin/customers/${loginId}`);
        assert.equal(history[0].text, "Sent back: Card Scheme Month 2, ₹5,000, Cheque 000123. Reason: The cheque came back");
        assert.equal(history[2].text, "Marked done: Card Scheme Month 1, ₹5,000, Cash");
    });

    test("the office can add a payment for a customer, and it still waits for the check", async () => {
        const { visitor, loginId } = await customer("Suma N.", "income", 200000);
        const [{ id }] = await visitor.months();
        await visitor.payOtherwise(`admin/pay/${id}`, "cash", "", 401);
        const proof = await admin.payOtherwise(`admin/pay/${id}`, "cheque", "000123");
        await admin.payOtherwise(`admin/pay/${id}`, "cash", "", 409);
        const [{ status, method }] = await visitor.months();
        assert.deepEqual([status, method, await count("payouts")], ["pending", "cheque", 0]);
        const { payment } = await admin.get(`admin/payments/${proof}`);
        assert.deepEqual([payment.byOffice, payment.hasPicture, payment.customer.id], [true, false, loginId]);
        assert.equal((await admin.request("GET", `proofs/${proof}/image`)).status, 404);
        await admin.post(`admin/payments/${proof}/accept`, { receivedOn: "2027-01-03" });
        assert.equal(await count("payouts"), 20);
        const { history } = await admin.get(`admin/customers/${loginId}`);
        assert.deepEqual([history[1].by, history[1].text], ["Owner", "Added a payment for Monthly Income Plan, ₹2,00,000, Cheque 000123"]);
    });

    test("cash never counts as a copied ID, and a cheque number is compared only with cheques", async () => {
        const a = await customer("A", "card", 1000, "9999999991");
        const b = await customer("B", "card", 1000, "9999999992");
        const c = await customer("C", "card", 1000, "9999999993");
        const pay = async (who: typeof a, method: string, id: string) => who.visitor.payOtherwise(`pay/${(await who.visitor.months())[0].id}`, method, id);
        await pay(a, "cash", "");
        const cash = await pay(b, "cash", "");
        assert.deepEqual((await admin.get(`admin/payments/${cash}`)).alsoUsedFor, []);
        await c.visitor.pay((await c.visitor.months())[0].id, "000123");
        await admin.post(`admin/payments/${cash}/reject`, { reason: "It was a cheque" });
        const cheque = await pay(b, "cheque", "000123");
        assert.deepEqual((await admin.get(`admin/payments/${cheque}`)).alsoUsedFor, []);
    });

    test("a database from before keeps its payments, with the right labels", async () => {
        const { visitor: card } = await customer();
        const { visitor: income } = await customer("Suma N.", "income", 200000);
        await card.pay((await card.months())[0].id);
        await income.pay((await income.months())[0].id, "UTR2027010301");
        await run(["ALTER TABLE proofs DROP COLUMN method"], ["ALTER TABLE proofs DROP COLUMN by_office"]);
        await run(...changes.map((sql): [string] => [sql]));
        const { waiting } = await admin.get("admin/payments");
        assert.deepEqual(waiting.map((p: Proof) => [p.method, p.transactionId, p.hasPicture]), [["upi", "123456789012", true], ["bank", "UTR2027010301", true]]);
    });
});

describe("One login", () => {
    test("a customer can add the second plan", async () => {
        const { visitor, loginId } = await customer();
        await visitor.post("another-plan", { plan: "income", amount: 100000 });
        await visitor.post("another-plan", { plan: "income", amount: 100000 }); // Pressed twice.
        const { requests } = await admin.get("admin/requests");
        assert.deepEqual([requests.length, requests[0].customer.id], [1, loginId]);
        const made = await admin.post(`admin/requests/${requests[0].id}/approve`);
        assert.deepEqual([made.customer.id, made.password], [loginId, null]);
        assert.deepEqual((await visitor.get("dashboard")).plans.map((plan: { kind: string }) => plan.kind), ["card", "income"]);
        const { history } = await admin.get(`admin/customers/${loginId}`);
        assert.equal(history.filter((line: { text: string }) => line.text.startsWith("Asked for")).length, 1);
    });

    test("the admin can join a new request only to the same mobile number", async () => {
        const { loginId } = await customer();
        const visitor = new Visitor();
        await visitor.post("requests", { name: "Ramesh K.", mobile: "+91 99999 99999", plan: "income", amount: 100000 });
        await visitor.post("requests", { name: "Someone", mobile: "8888888888", plan: "income", amount: 100000 });
        const [same, other] = (await admin.get("admin/requests")).requests;
        assert.deepEqual(same.sameMobile.map((person: { id: string }) => person.id), [loginId]);
        await admin.post(`admin/requests/${other.id}/approve`, { existingId: loginId }, 400);
        assert.equal(await count("requests", "status = 'new'"), 2);
        await admin.post(`admin/requests/${same.id}/approve`, { existingId: loginId });
        assert.equal((await admin.get(`admin/customers/${loginId}`)).plans.length, 2);
    });

    test("a declined request makes no account", async () => {
        await new Visitor().post("requests", { name: "Someone", mobile: "8888888888", plan: "card", amount: 1000 });
        const [request] = (await admin.get("admin/requests")).requests;
        await admin.post(`admin/requests/${request.id}/reject`);
        assert.deepEqual((await admin.get("admin/customers")).customers, []);
        assert.equal(await count("accounts"), 1);
    });

    test("search finds a customer by name, User ID or mobile", async () => {
        const { loginId } = await customer();
        await customer("Lakshmi S.", "card", 2000, "9999999998");
        for (const search of ["ramesh", loginId.toLowerCase(), "99999 99999"]) {
            const { customers } = await admin.get(`admin/customers?plan=card&q=${encodeURIComponent(search)}`);
            assert.deepEqual(customers.map((row: { customer: { name: string } }) => row.customer.name), ["Ramesh K."], search);
        }
        assert.deepEqual((await admin.get("admin/customers?q=%25")).customers, []);
    });
});

describe("Records stay right", () => {
    /** Ten people press at the same moment. Returns how many of them it worked for. */
    async function together(press: (i: number) => Promise<unknown>): Promise<number> {
        const results = await Promise.allSettled(Array.from({ length: 10 }, (_, i) => press(i)));
        return results.filter((result) => result.status === "fulfilled").length;
    }

    test("pressing at the same moment counts once", async () => {
        const { visitor } = await customer("Suma N.", "income", 200000);
        const [{ id }] = await visitor.months();
        assert.equal(await together(() => visitor.pay(id)), 1);
        assert.deepEqual([await count("proofs"), await count("screenshots")], [1, 1]);
        const proof = (await first<{ id: number }>("SELECT id FROM proofs"))!.id;
        assert.equal(await together(() => admin.post(`admin/payments/${proof}/accept`)), 1);
        assert.equal(await count("payouts"), 20);
        goTo("2027-02-11");
        const [one] = await payoutIds();
        assert.equal(await together((i) => admin.post(`admin/payouts/${one}/paid`, { transactionId: `UTR00000${i}` })), 1);
        assert.equal(await count("events", "text LIKE 'Paid out%'"), 1);
    });

    test("approvals at the same moment give different User IDs", async () => {
        for (let i = 0; i < 10; i++) {
            await run(["INSERT INTO requests (name, mobile, kind, amount, created_at) VALUES (?, '+919999999999', 'card', 1000, '')", `N${i}`]);
        }
        assert.equal(await together((i) => admin.post(`admin/requests/${i + 1}/approve`)), 10);
        const [ids] = await run(["SELECT login_id FROM accounts WHERE role = 'customer' ORDER BY login_id"]);
        assert.deepEqual(ids, Array.from({ length: 10 }, (_, i) => ({ login_id: `SIRE-${1001 + i}` })));
        assert.deepEqual([await count("plans"), await count("instalments")], [10, 90]);
    });

    test("if any part can't be saved, nothing is", async () => {
        const { visitor } = await customer();
        const [month] = await visitor.months();
        await run(["CREATE TRIGGER full BEFORE INSERT ON screenshots BEGIN SELECT RAISE(ABORT, 'database is full'); END"]);
        await visitor.pay(month.id, undefined, 503);
        assert.equal(await count("proofs"), 0);
        assert.equal((await visitor.months())[0].status, "due");
    });

    test("history can't be changed or deleted", async () => {
        await customer();
        await assert.rejects(run(["UPDATE events SET text = 'Nothing happened'"]));
        await assert.rejects(run(["DELETE FROM events"]));
        assert.ok((await count("events")) > 0);
    });
});
