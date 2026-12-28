"use client";

import { useState } from "react";
import { BigButton, CopyRow, Field, Modal, Note, Problem } from "@/components/portal/ui";
import { post, useAction, type Bank, type Payout } from "@/lib/portal/api";
import { formatAccountNumber, formatDay } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

/** The site never sends money. The admin pays from their own bank, then writes down the ID here. */
export function MarkPaidDialog({ payout, name, bank, close, done }: {
    payout: Payout;
    name: string;
    bank: Bank | null;
    close: () => void;
    done: () => void;
}) {
    const [transactionId, setTransactionId] = useState("");
    const { busy, error, run } = useAction();
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            await post(`admin/payouts/${payout.id}/paid`, { transactionId });
            done();
        });
    };
    return (
        <Modal title="Mark Payout as Paid" note={`${name}, Month ${payout.month}, ${formatDay(payout.dueOn)}`} close={close}>
            <div className="border border-neutral-200 rounded-2xl px-5">
                <CopyRow label="Amount" value={formatINR(payout.amount)} copy={String(payout.amount)} />
                {bank && <CopyRow label={`${bank.holder}, ${bank.bankName}`} value={formatAccountNumber(bank.number)} copy={bank.number} />}
                {bank && <CopyRow label="IFSC Code" value={bank.ifsc} />}
            </div>
            {!bank && <Note>{name} hasn&apos;t added a bank account yet.</Note>}
            <form onSubmit={submit} className="space-y-5">
                <Field
                    label="Transaction ID of your bank transfer" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter the transaction ID" autoComplete="off" maxLength={50}
                />
                <Problem>{error}</Problem>
                <BigButton color="green" busy={busy}>Save</BigButton>
            </form>
        </Modal>
    );
}
