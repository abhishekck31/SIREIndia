/** Where a customer sends the money. The details come from the environment, never from the code. */

import QRCode from "qrcode";
import type { PlanKind } from "../../lib/portal/types";
import { config } from "./config";

/**
 * UPI for the monthly Card Scheme payment, bank transfer for the Monthly Income Plan, because one
 * UPI payment is usually limited to ₹1,00,000. null means the details aren't filled in yet.
 */
export async function payTo(kind: PlanKind, amount: number, month: number, loginId: string) {
    const { upiId, upiName, bank } = config();
    if (kind === "income") return Object.values(bank).every(Boolean) ? { type: "bank" as const, ...bank } : null;
    if (!upiId) return null;
    const part = (value: string) => encodeURIComponent(value).replace("%40", "@");
    const link = `upi://pay?pa=${part(upiId)}&pn=${part(upiName)}&am=${amount}.00&cu=INR&tn=${part(`${loginId} Month ${month}`)}`;
    const svg = await QRCode.toString(link, { type: "svg", errorCorrectionLevel: "M", margin: 2 });
    return { type: "upi" as const, upiId, name: upiName, link, qr: `data:image/svg+xml,${encodeURIComponent(svg)}` };
}
