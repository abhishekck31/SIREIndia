/** Employees and partners who bring customers, each with a referral code. The office pays any incentive by itself. */

import { randomInt } from "node:crypto";
import type { Partner, PartnerKind, Referrer } from "../../lib/portal/types";
import { ApiError, notFound } from "./errors";
import { clock } from "./rules";
import type { Account } from "./sessions";
import { first, rows, run, type Statement } from "./store";

export interface PartnerRow {
    id: number;
    code: string;
    kind: PartnerKind;
    name: string;
    mobile: string;
    aadhaar_last4: string;
}

type Fields = Pick<Partner, "kind" | "name" | "mobile" | "aadhaarLast4">;

export const showReferrer = ({ id, name, code }: PartnerRow): Referrer => ({ id, name, code });

const COUNTED = `SELECT r.*,
    (SELECT COUNT(*) FROM accounts a WHERE a.partner_id = r.id) AS customers,
    (SELECT COUNT(*) FROM accounts a WHERE a.partner_id = r.id AND EXISTS (
        SELECT 1 FROM plans p JOIN instalments i ON i.plan_id = p.id WHERE p.account_id = a.id AND i.status = 'done'
    )) AS paying
    FROM partners r`;

const show = (row: PartnerRow & { customers: number; paying: number }): Partner => ({
    ...showReferrer(row),
    kind: row.kind,
    mobile: row.mobile,
    aadhaarLast4: row.aadhaar_last4,
    customers: row.customers,
    paying: row.paying,
});

/** Those who brought the most customers come first. */
export const listPartners = async () =>
    (await rows<Parameters<typeof show>[0]>(`${COUNTED} ORDER BY customers DESC, r.name, r.id`)).map(show);

export async function showPartner(id: number): Promise<Partner> {
    const row = await first<Parameters<typeof show>[0]>(`${COUNTED} WHERE r.id = ?`, id);
    if (!row) throw notFound();
    return show(row);
}

export async function findPartner(id: number): Promise<PartnerRow> {
    const partner = await first<PartnerRow>("SELECT * FROM partners WHERE id = ?", id);
    if (!partner) throw notFound();
    return partner;
}

/** Small letters and spaces don't matter. Nothing typed means that no one brought the customer. */
export async function partnerWithCode(typed: string): Promise<PartnerRow | null> {
    const code = typed.replace(/[\s-]/g, "").toUpperCase();
    if (!code) return null;
    const partner = await first<PartnerRow>("SELECT * FROM partners WHERE code = ?", code);
    if (!partner) throw new ApiError("That referral code isn't right. Please check it, or leave it empty.", 400, "referral");
    return partner;
}

/** "Ravi Kumar" -> RAVI4827, easy to say on the phone: no 0 or 1, which look like letters. */
function newCode(name: string): string {
    const letters = name.toUpperCase().match(/[A-Z]{2,}/)?.[0].slice(0, 8) ?? "SIRE";
    return letters + Array.from({ length: 4 }, () => randomInt(2, 10)).join("");
}

async function check({ kind, mobile, aadhaarLast4 }: Fields, id = 0): Promise<void> {
    if (kind !== "employee" && kind !== "partner") throw new ApiError("Please choose employee or partner.", 400, "kind");
    if (!/^\d{4}$/.test(aadhaarLast4)) throw new ApiError("Please enter only the last 4 digits of the Aadhaar number.", 400, "aadhaarLast4");
    const same = await first<PartnerRow>("SELECT * FROM partners WHERE mobile = ? AND id <> ?", mobile, id);
    if (same) throw new ApiError(`This mobile number already has a code: ${same.name}, ${same.code}.`, 400, "mobile");
}

const history = (admin: Account, text: string): Statement => [
    "INSERT INTO events (at, actor_id, text) VALUES (?, ?, ?)", clock.now().toISOString(), admin.id, text,
];

export async function addPartner(admin: Account, fields: Fields): Promise<Partner> {
    await check(fields);
    let code = newCode(fields.name);
    while (await first("SELECT 1 FROM partners WHERE code = ?", code)) code = newCode(fields.name);
    const saved = await run(
        [
            "INSERT INTO partners (code, kind, name, mobile, aadhaar_last4, created_at) VALUES (?, ?, ?, ?, ?, ?)",
            code, fields.kind, fields.name, fields.mobile, fields.aadhaarLast4, clock.now().toISOString(),
        ],
        history(admin, `Made referral code ${code} for ${fields.name}`),
        ["SELECT id FROM partners WHERE code = ?", code],
    );
    return showPartner((saved[2][0] as { id: number }).id);
}

/** The code itself never changes, since it may be printed on an ID card. */
export async function changePartner(admin: Account, id: number, fields: Fields): Promise<void> {
    const { code } = await findPartner(id);
    await check(fields, id);
    await run(
        [
            "UPDATE partners SET kind = ?, name = ?, mobile = ?, aadhaar_last4 = ? WHERE id = ?",
            fields.kind, fields.name, fields.mobile, fields.aadhaarLast4, id,
        ],
        history(admin, `Changed the details of referral code ${code}, now ${fields.name}`),
    );
}
