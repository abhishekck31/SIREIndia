/** The dates and amounts of the two plans. The figures come from the website's own files in lib/data. */

import * as card from "../../lib/data/cardScheme";
import * as income from "../../lib/data/investmentPlans";
import type { PlanKind } from "../../lib/portal/types";
import { config } from "./config";

export const AMOUNTS: Record<PlanKind, number[]> = { card: card.MONTHLY_AMOUNTS, income: income.INVESTMENT_AMOUNTS };
export const PLAN_NAME: Record<PlanKind, string> = { card: "Card Scheme", income: "Monthly Income Plan" };
/** What an Indian bank account number and IFSC code look like. */
export const ACCOUNT_NUMBER = /^\d{6,20}$/;
export const IFSC = /^[A-Z]{4}0[A-Z0-9]{6}$/;
export const INCOME_MONTHS = income.DURATION_MONTHS;

/** The time that records carry. It is another moment only on the test address (DEMO_NOW) and in tests. */
export const clock = {
    pretend: "",
    now(): Date {
        return new Date(this.pretend || config().demoNow || Date.now());
    },
};

/** A moment in India time: "2027-01-05T10:30:00+05:30" */
export function indiaTime(moment: Date | string): string {
    return `${new Date(new Date(moment).getTime() + 330 * 60_000).toISOString().slice(0, 19)}+05:30`;
}

/** Days are "2027-01-05" everywhere, so they compare as text and never shift with a time zone. */
export const today = () => indiaTime(clock.now()).slice(0, 10);

export function isDay(value: unknown): value is string {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && addDays(value, 0) === value;
}

export function addDays(day: string, days: number): string {
    const moved = new Date(`${day}T00:00:00Z`);
    if (Number.isNaN(moved.getTime())) return "";
    moved.setUTCDate(moved.getUTCDate() + days);
    return moved.toISOString().slice(0, 10);
}

/** The same day `months` later, or that month's last day when it is shorter. */
export function addMonths(day: string, months: number): string {
    const [year, month, date] = day.split("-").map(Number);
    const last = new Date(Date.UTC(year, month + months, 0));
    last.setUTCDate(Math.min(date, last.getUTCDate()));
    return last.toISOString().slice(0, 10);
}

export const monthStart = (day: string) => `${day.slice(0, 8)}01`;
export const monthEnd = (day: string) => addDays(addMonths(monthStart(day), 1), -1);

/** The next due day of the Card Scheme, counting `on` itself. */
export function defaultFirstDue(on: string): string {
    const due = on.slice(0, 8) + String(config().cardDueDay).padStart(2, "0");
    return due >= on ? due : addMonths(due, 1);
}

export const cardBonus = (amount: number) => card.calculateCardScheme(amount).bonus;

export const cardDueDates = (firstDue: string) =>
    Array.from({ length: card.DURATION_MONTHS }, (_, i) => addMonths(firstDue, i));

/** Every payout for money received on `receivedOn`. */
export const incomePayouts = (amount: number, receivedOn: string) =>
    income.getMonthlySchedule(amount).map(({ month, payout }) => ({
        number: month,
        amount: payout,
        dueOn: addMonths(receivedOn, config().payoutStartMonths + month - 1),
    }));
