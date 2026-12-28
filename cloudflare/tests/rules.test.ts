import assert from "node:assert/strict";
import { test } from "node:test";
import { shrinkBy } from "../../lib/portal/pictureSize";
import * as rules from "../../lib/portal/server/rules";

test("₹1,00,000 pays ₹7,200 rising to ₹11,000", () => {
    const payouts = rules.incomePayouts(100000, "2027-01-11");
    assert.deepEqual(payouts[0], { number: 1, amount: 7200, dueOn: "2027-02-11" });
    assert.deepEqual(payouts.at(-1), { number: 20, amount: 11000, dueOn: "2028-09-11" });
    assert.equal(payouts.reduce((sum, payout) => sum + payout.amount, 0), 182000);
});

test("month ends do not drift", () => {
    const days = rules.incomePayouts(100000, "2027-01-31").map((payout) => payout.dueOn);
    assert.deepEqual(days.slice(0, 3), ["2027-02-28", "2027-03-31", "2027-04-30"]);
    assert.equal(rules.monthEnd("2028-02-10"), "2028-02-29");
    assert.equal(rules.addMonths("2027-12-05", 1), "2028-01-05");
});

test("the first due day is the next fifth", () => {
    assert.equal(rules.defaultFirstDue("2027-01-05"), "2027-01-05");
    assert.equal(rules.defaultFirstDue("2026-12-28"), "2027-01-05");
});

test("a day starts at midnight in India", () => {
    assert.equal(rules.indiaTime("2027-01-04T18:29:59Z"), "2027-01-04T23:59:59+05:30");
    assert.equal(rules.indiaTime("2027-01-04T18:30:00Z"), "2027-01-05T00:00:00+05:30");
    assert.deepEqual(["2027-02-30", "2027-1-5", "", null].map(rules.isDay), [false, false, false, false]);
});

test("a long scrolling screenshot keeps enough width to read", () => {
    assert.equal(Math.round(1080 * shrinkBy(1080, 2400, 1400, 640)), 640);
    assert.equal(Math.round(1080 * shrinkBy(1080, 8000, 1400, 640)), 640);
    assert.equal(shrinkBy(300, 500, 1400, 640), 1);
});
