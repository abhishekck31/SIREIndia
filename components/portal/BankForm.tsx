"use client";

import { useState } from "react";
import { BigButton, Field, Problem } from "@/components/portal/ui";
import { ApiError, post, useAction, type Bank } from "@/lib/portal/api";

/** The account that a customer's payouts go to. The number is typed twice, since a mistake sends money away. */
export function BankForm({ path, bank, done }: { path: string; bank?: Bank | null; done: () => void }) {
    const [form, setForm] = useState({
        holder: bank?.holder ?? "", bankName: bank?.bankName ?? "", number: bank?.number ?? "", again: "", ifsc: bank?.ifsc ?? "",
    });
    const { busy, error, run } = useAction();
    const type = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            const { again, ...details } = form;
            if (again.replace(/\s/g, "") !== form.number.replace(/\s/g, "")) {
                throw new ApiError("The two account numbers are different.", 400);
            }
            await post(path, details);
            done();
        });
    };
    return (
        <form onSubmit={submit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Account Holder" name="holder" value={form.holder} onChange={type} maxLength={80} />
                <Field label="Bank" name="bankName" value={form.bankName} onChange={type} maxLength={80} />
                <Field label="Account Number" name="number" inputMode="numeric" autoComplete="off" value={form.number} onChange={type} maxLength={30} />
                <Field label="Account Number Again" name="again" inputMode="numeric" autoComplete="off" value={form.again} onChange={type} maxLength={30} />
                <Field label="IFSC Code" name="ifsc" autoComplete="off" value={form.ifsc} onChange={type} maxLength={20} />
            </div>
            <Problem>{error}</Problem>
            <BigButton busy={busy} color="green" className="sm:w-auto sm:px-12">Save Bank Account</BigButton>
        </form>
    );
}
