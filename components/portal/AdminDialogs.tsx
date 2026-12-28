"use client";

import { useState } from "react";
import { BigButton, CopyRow, Field, Modal, Problem } from "@/components/portal/ui";
import { useAction, type Person } from "@/lib/portal/api";

/** Asks why, then does something that goes against an earlier step. The reason is kept in the history. */
export function ReasonDialog({ title, note, button, hint, action, close }: {
    title: string;
    note: string;
    button: string;
    hint?: string;
    action: (reason: string) => Promise<unknown>;
    close: () => void;
}) {
    const [reason, setReason] = useState("");
    const { busy, error, run } = useAction();
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => { await action(reason); });
    };
    return (
        <Modal title={title} note={note} close={close}>
            <form onSubmit={submit} className="space-y-5">
                <Field label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} hint={hint} />
                <Problem>{error}</Problem>
                <BigButton busy={busy}>{button}</BigButton>
            </form>
        </Modal>
    );
}

/** The one time a password can be seen. The server keeps only a scrambled copy. */
export function LoginDetailsDialog({ customer, password, close }: { customer: Person; password: string; close: () => void }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        await navigator.clipboard.writeText(`SIRE India login\nUser ID: ${customer.id}\nPassword: ${password}\n${window.location.origin}/login`);
        setCopied(true);
    };
    return (
        <Modal title="Account Ready" note={`Give these login details to ${customer.name}`}>
            <div className="border border-neutral-200 rounded-2xl px-5">
                <CopyRow label="User ID" value={customer.id} />
                <CopyRow label="Password" value={password} />
            </div>
            <p className="text-sm text-neutral-600">Copy them now. This password can&apos;t be seen again, but you can always make a new one from the customer&apos;s page.</p>
            <BigButton type="button" color="orange" onClick={copy}>{copied ? "Copied" : "Copy Details"}</BigButton>
            <BigButton type="button" color="plain" onClick={close}>Done</BigButton>
        </Modal>
    );
}
