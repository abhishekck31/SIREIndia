/** The ways to pay SIRE India. Used by the pages and by the API itself (cloudflare/api). */

import type { PaymentMethod, PlanKind } from "./types";

export const METHOD_NAME: Record<PaymentMethod, string> = { upi: "UPI", bank: "Bank Transfer", cash: "Cash", cheque: "Cheque" };

/** What a payment with a screenshot is labelled as: the pay page shows UPI for one plan and the bank account for the other. */
export const ONLINE_METHOD: Record<PlanKind, PaymentMethod> = { card: "upi", income: "bank" };

export const methodsFor = (kind: PlanKind): PaymentMethod[] => [ONLINE_METHOD[kind], "cash", "cheque"];
