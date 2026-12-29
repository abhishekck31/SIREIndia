/** Settings from the Worker's variables and secrets (README.md lists them). */

import { env } from "cloudflare:workers";
import openPlans from "../../lib/portal/open-plans.json";
import type { PlanKind } from "../../lib/portal/types";

/** The automatic tests may change settings for one request. Never on a real address. */
let changed: Record<string, string> = {};
export const changeForTest = (settings: Record<string, string>) => (changed = settings);

const text = (name: keyof Cloudflare.Env & string) => String(changed[name] ?? env[name] ?? "").trim();

function whole(name: keyof Cloudflare.Env & string, normal: number, low: number, high: number): number {
    const raw = text(name);
    const value = raw ? Number(raw) : normal;
    if (!Number.isInteger(value) || value < low || value > high) {
        throw new Error(`${name} must be a whole number from ${low} to ${high}.`);
    }
    return value;
}

/** The plans that customers can ask for online. The office can always look after every plan. */
export function isOpen(kind: PlanKind): boolean {
    if (text("DEMO_NOW")) return true;
    return (text("OPEN_PLANS") ? text("OPEN_PLANS").split(",") : (openPlans as string[])).includes(kind);
}

export const config = () => ({
    setupCode: text("SETUP_CODE"),
    demoNow: text("DEMO_NOW"),
    upiId: text("UPI_ID"),
    upiName: text("UPI_NAME") || "SIRE India",
    bank: {
        holder: text("BANK_ACCOUNT_NAME"),
        bankName: text("BANK_NAME"),
        number: text("BANK_ACCOUNT_NUMBER").replace(/\s/g, ""),
        ifsc: text("BANK_IFSC").replace(/\s/g, "").toUpperCase(),
    },
    cardDueDay: whole("CARD_DUE_DAY", 5, 1, 28),
    payoutStartMonths: whole("PAYOUT_START_MONTHS", 1, 0, 12),
    payoutEarlyDays: whole("PAYOUT_EARLY_DAYS", 3, 0, 31),
    newPasswordAtFirstLogin: text("NEW_PASSWORD_AT_FIRST_LOGIN") !== "0",
});
