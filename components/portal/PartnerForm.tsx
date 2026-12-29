"use client";

import { useState } from "react";
import { BigButton, Field, Problem, SelectField } from "@/components/portal/ui";
import { post, useAction, type Partner } from "@/lib/portal/api";
import { formatMobile, PARTNER_KIND_NAME } from "@/lib/portal/format";

/** Adds an employee or partner, or changes their details. The server makes the referral code. */
export function PartnerForm({ partner, button, done }: { partner?: Partner; button: string; done: (made?: Partner) => void }) {
    const [form, setForm] = useState({
        kind: partner?.kind ?? "employee", name: partner?.name ?? "", mobile: partner ? formatMobile(partner.mobile) : "", aadhaarLast4: partner?.aadhaarLast4 ?? "",
    });
    const { busy, error, run } = useAction();
    const type = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => done((await post<{ partner?: Partner }>(partner ? `admin/partners/${partner.id}` : "admin/partners", form)).partner));
    };
    return (
        <form onSubmit={submit} className="space-y-5">
            <SelectField label="Employee or Partner" name="kind" value={form.kind} onChange={type}>
                {Object.entries(PARTNER_KIND_NAME).map(([kind, name]) => <option key={kind} value={kind}>{name}</option>)}
            </SelectField>
            <Field label="Full Name" name="name" value={form.name} onChange={type} maxLength={80} autoComplete="off" />
            <Field label="Mobile Number" name="mobile" type="tel" value={form.mobile} onChange={type} maxLength={20} autoComplete="off" placeholder="+91 99999 99999" />
            <Field
                label="Aadhaar, Last 4 Digits" name="aadhaarLast4" inputMode="numeric" pattern="\d{4}" title="4 digits" minLength={4} maxLength={4} autoComplete="off"
                value={form.aadhaarLast4} onChange={type} hint="Check the card itself, and type only the last 4 digits. The full number is never kept here."
            />
            <Problem>{error}</Problem>
            <BigButton color="green" busy={busy}>{button}</BigButton>
        </form>
    );
}
