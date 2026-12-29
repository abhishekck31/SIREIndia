/** Where a customer sends the money. The details come from the environment, never from the code. */

import QRCode from "qrcode";
import type { PlanKind } from "../../lib/portal/types";
import { config } from "./config";
import { ACCOUNT_NUMBER, IFSC } from "./rules";

const UPI_ID = /^[\w.-]{2,}@[a-z][a-z0-9.-]+$/i;

/** The settings that are empty or can't be right. While there are any, customers aren't told to pay there. */
function problems() {
    const { upiId, bank } = config();
    const wrong = (checks: Record<string, boolean>) => Object.keys(checks).filter((name) => !checks[name]);
    return {
        upi: wrong({ UPI_ID: UPI_ID.test(upiId) }),
        bank: wrong({
            BANK_ACCOUNT_NAME: Boolean(bank.holder),
            BANK_NAME: Boolean(bank.bankName),
            BANK_ACCOUNT_NUMBER: ACCOUNT_NUMBER.test(bank.number),
            BANK_IFSC: IFSC.test(bank.ifsc),
        }),
    };
}

/** A payment link for any UPI app, and the same as a QR code. */
async function upi(extra: Record<string, string>) {
    const { upiId, upiName } = config();
    const part = (value: string) => encodeURIComponent(value).replace("%40", "@");
    const link = `upi://pay?${Object.entries({ pa: upiId, pn: upiName, ...extra }).map(([name, value]) => `${name}=${part(value)}`).join("&")}`;
    const svg = await QRCode.toString(link, { type: "svg", errorCorrectionLevel: "M", margin: 2 });
    return { type: "upi" as const, upiId, name: upiName, link, qr: `data:image/svg+xml,${encodeURIComponent(svg)}` };
}

/**
 * UPI for the monthly Card Scheme payment, bank transfer for the Monthly Income Plan, because one
 * UPI payment is usually limited to ₹1,00,000. null means the details aren't filled in yet.
 */
export async function payTo(kind: PlanKind, amount: number, month: number, loginId: string) {
    const wrong = problems();
    if (kind === "income") return wrong.bank.length ? null : { type: "bank" as const, ...config().bank };
    return wrong.upi.length ? null : upi({ am: `${amount}.00`, cu: "INR", tn: `${loginId} Month ${month}` });
}

/** The same details for the office to check, and what is missing. */
export async function payDetails() {
    const wrong = problems();
    return { upi: wrong.upi.length ? null : await upi({}), bank: wrong.bank.length ? null : config().bank, problems: wrong };
}
