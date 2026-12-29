/** What the portal's API answers. Used by the pages and by the API itself (cloudflare/api). */

export type PlanKind = "card" | "income";
export type PaymentMethod = "upi" | "bank" | "cash" | "cheque";

export interface Person {
    id: string;
    name: string;
    mobile: string;
}

export interface Me {
    user: (Person & { role: "customer" | "admin"; mustChangePassword: boolean }) | null;
}

export type InstalmentStatus = "due" | "next" | "upcoming" | "overdue" | "sentBack" | "pending" | "done";

export interface Instalment {
    id: number;
    month: number;
    amount: number;
    dueOn: string | null;
    status: InstalmentStatus;
    canPay: boolean;
    /** How it was paid, once a payment is waiting for a check or done. */
    method: PaymentMethod | null;
    transactionId: string;
    proofId: number | null;
    reason: string;
}

export interface Payout {
    id: number;
    month: number;
    amount: number;
    dueOn: string;
    paidOn: string | null;
    transactionId: string;
    status: "paid" | "dueToday" | "overdue" | "next" | "upcoming";
    canMark: boolean;
}

export interface Plan {
    id: number;
    kind: PlanKind;
    amount: number;
    bonus: number;
    startedOn: string | null;
    instalments: Instalment[];
    payouts?: Payout[];
}

export interface Bank {
    holder: string;
    bankName: string;
    number: string;
    ifsc: string;
}

export interface Proof {
    id: number;
    customer: Person;
    kind: PlanKind;
    month: number;
    dueOn: string | null;
    amount: number;
    method: PaymentMethod;
    /** The cheque number for a cheque, empty for cash. */
    transactionId: string;
    byOffice: boolean;
    hasPicture: boolean;
    status: "pending" | "accepted" | "rejected";
    reason: string;
    sentAt: string;
    decidedAt: string | null;
}
