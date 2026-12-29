/** Reads records and turns them into what the website's pages show. */

import type { Bank, Instalment, InstalmentStatus, PaymentMethod, Payout, Person, Plan, PlanKind, Proof } from "../../lib/portal/types";
import { config } from "./config";
import { addDays, indiaTime, today } from "./rules";
import { run, rows, type Statement } from "./store";
import type { Account } from "./sessions";

interface PlanRow {
    id: number;
    account_id: number;
    kind: PlanKind;
    amount: number;
    bonus: number;
    started_on: string | null;
    login_id: string;
    name: string;
    mobile: string;
}
export interface InstalmentRow {
    id: number;
    plan_id: number;
    number: number;
    amount: number;
    due_on: string | null;
    status: "due" | "pending" | "done";
}
interface LatestProofRow {
    id: number;
    instalment_id: number;
    method: PaymentMethod;
    transaction_id: string;
    status: Proof["status"];
    reason: string;
}
export interface PayoutRow {
    id: number;
    plan_id: number;
    number: number;
    amount: number;
    due_on: string;
    paid_on: string | null;
    transaction_id: string;
}
export interface ProofRow {
    id: number;
    instalment_id: number;
    method: PaymentMethod;
    by_office: number;
    has_picture: number;
    transaction_id: string;
    status: Proof["status"];
    reason: string;
    sent_at: string;
    decided_at: string | null;
    plan_id: number;
    account_id: number;
    kind: PlanKind;
    number: number;
    amount: number;
    due_on: string | null;
    login_id: string;
    name: string;
    mobile: string;
}

export const person = (row: Pick<Account, "login_id" | "name" | "mobile">): Person => ({
    id: row.login_id,
    name: row.name,
    mobile: row.mobile,
});

/** Overdue payments, and the next one that isn't paid yet. */
export function canPay(item: InstalmentRow, siblings: InstalmentRow[]): boolean {
    if (item.status !== "due") return false;
    if (!item.due_on || item.due_on <= today()) return true;
    return item.id === siblings.find((other) => other.status === "due")?.id;
}

function instalmentStatus(item: InstalmentRow, latest: LatestProofRow | undefined, isNext: boolean): InstalmentStatus {
    if (item.status !== "due") return item.status;
    if (latest?.status === "rejected") return "sentBack";
    if (item.due_on && item.due_on < today()) return "overdue";
    if (!item.due_on || (isNext && item.due_on <= addDays(today(), 7))) return "due";
    return isNext ? "next" : "upcoming";
}

function showInstalments(items: InstalmentRow[], latest: Map<number, LatestProofRow>): Instalment[] {
    const next = items.find((item) => item.status === "due")?.id;
    return items.map((item) => {
        const proof = latest.get(item.id);
        const status = instalmentStatus(item, proof, item.id === next);
        return {
            id: item.id,
            month: item.number,
            amount: item.amount,
            dueOn: item.due_on,
            status,
            canPay: canPay(item, items),
            method: proof && item.status !== "due" ? proof.method : null,
            transactionId: proof && item.status !== "due" ? proof.transaction_id : "",
            proofId: proof?.id ?? null,
            reason: proof && status === "sentBack" ? proof.reason : "",
        };
    });
}

export const payoutCanBeMarked = (item: PayoutRow) =>
    !item.paid_on && item.due_on <= addDays(today(), config().payoutEarlyDays);

function payoutStatus(item: PayoutRow, isNext: boolean): Payout["status"] {
    if (item.paid_on) return "paid";
    if (item.due_on < today()) return "overdue";
    if (item.due_on === today()) return "dueToday";
    return isNext ? "next" : "upcoming";
}

export const showPayout = (item: PayoutRow, isNext: boolean): Payout => ({
    id: item.id,
    month: item.number,
    amount: item.amount,
    dueOn: item.due_on,
    paidOn: item.paid_on,
    transactionId: item.transaction_id,
    status: payoutStatus(item, isNext),
    canMark: payoutCanBeMarked(item),
});

function group<Row>(items: Row[], key: (item: Row) => number): Map<number, Row[]> {
    const groups = new Map<number, Row[]>();
    for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
    return groups;
}

/** Plans with everything in them, for the plans p of accounts a that match `where`. */
export async function loadPlans(where: string, ...values: (string | number)[]): Promise<{ owner: Person; plan: Plan }[]> {
    const from = `FROM plans p JOIN accounts a ON a.id = p.account_id WHERE ${where}`;
    const chosen = `(SELECT p.id ${from})`;
    const [plans, instalments, proofs, payouts] = (await run(
        [`SELECT p.*, a.login_id, a.name, a.mobile ${from} ORDER BY p.id`, ...values],
        [`SELECT * FROM instalments WHERE plan_id IN ${chosen} ORDER BY plan_id, number`, ...values],
        [
            `SELECT id, instalment_id, method, transaction_id, status, reason FROM proofs
             WHERE instalment_id IN (SELECT id FROM instalments WHERE plan_id IN ${chosen}) ORDER BY id`,
            ...values,
        ],
        [`SELECT * FROM payouts WHERE plan_id IN ${chosen} ORDER BY plan_id, number`, ...values],
    )) as [PlanRow[], InstalmentRow[], LatestProofRow[], PayoutRow[]];

    const latest = new Map(proofs.map((proof) => [proof.instalment_id, proof]));
    const instalmentsOf = group(instalments, (item) => item.plan_id);
    const payoutsOf = group(payouts, (item) => item.plan_id);
    return plans.map((row) => {
        const plan: Plan = {
            id: row.id,
            kind: row.kind,
            amount: row.amount,
            bonus: row.bonus,
            startedOn: row.started_on,
            instalments: showInstalments(instalmentsOf.get(row.id) ?? [], latest),
        };
        if (row.kind === "income") {
            const items = payoutsOf.get(row.id) ?? [];
            const next = items.find((item) => !item.paid_on)?.id;
            plan.payouts = items.map((item) => showPayout(item, item.id === next));
        }
        return { owner: person(row), plan };
    });
}

export interface BankRow {
    holder: string;
    bank_name: string;
    number: string;
    ifsc: string;
}

export const bankOf = (accountId: number): Statement => ["SELECT * FROM banks WHERE account_id = ?", accountId];

/** Customers see only the last four digits. Admins need the whole number to pay. */
export function showBank(row: Partial<BankRow> | undefined, viewer: Account["role"]): Bank | null {
    if (!row?.number) return null;
    const full = viewer === "admin";
    return {
        holder: row.holder ?? "",
        bankName: row.bank_name ?? "",
        number: full ? row.number : `XXXX ${row.number.slice(-4)}`,
        ifsc: full ? (row.ifsc ?? "") : "",
    };
}

/** Proofs f with their instalment i, plan p and customer a. */
export const PROOFS = `SELECT f.*, EXISTS (SELECT 1 FROM screenshots s WHERE s.proof_id = f.id) AS has_picture, i.plan_id, i.number, i.amount, i.due_on, p.account_id, p.kind, a.login_id, a.name, a.mobile
    FROM proofs f JOIN instalments i ON i.id = f.instalment_id JOIN plans p ON p.id = i.plan_id JOIN accounts a ON a.id = p.account_id`;

export const findProof = async (id: number) => (await rows<ProofRow>(`${PROOFS} WHERE f.id = ?`, id))[0];

export const showProof = (row: ProofRow): Proof => ({
    id: row.id,
    customer: person(row),
    kind: row.kind,
    month: row.number,
    dueOn: row.due_on,
    amount: row.amount,
    method: row.method,
    transactionId: row.transaction_id,
    byOffice: Boolean(row.by_office),
    hasPicture: Boolean(row.has_picture),
    status: row.status,
    reason: row.reason,
    sentAt: indiaTime(row.sent_at),
    decidedAt: row.decided_at && indiaTime(row.decided_at),
});
