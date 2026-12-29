"use client";

import { AdminShell } from "@/components/portal/AdminShell";
import { Cell, DarkTable, Loading, PaidBy, PillLink, Status } from "@/components/portal/ui";
import { useApi, type Proof } from "@/lib/portal/api";
import { formatTime, PLAN_NAME } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

const HEAD = ["Customer", "Plan", ">Amount", "Paid By", "Sent", "Status", ""];

function Row({ proof }: { proof: Proof }) {
    return (
        <tr className="h-16">
            <Cell>
                <span className="font-bold text-white text-base">{proof.customer.name}</span>
                <span className="block text-amber-500 text-xs">{proof.customer.id}</span>
            </Cell>
            <Cell>{PLAN_NAME[proof.kind]}{proof.kind === "card" && <span className="block text-xs text-stone-400">Month {proof.month}</span>}</Cell>
            <Cell mono right>{formatINR(proof.amount)}</Cell>
            <Cell><PaidBy {...proof} /></Cell>
            <Cell>{formatTime(proof.sentAt)}{proof.byOffice && <span className="block text-xs text-stone-400">Added by the office</span>}</Cell>
            <Cell><Status value={proof.status === "accepted" && proof.kind === "income" ? "received" : proof.status} /></Cell>
            <Cell><PillLink href={`/admin/payments/check?id=${proof.id}`}>Open</PillLink></Cell>
        </tr>
    );
}

export default function PaymentsPage() {
    const { data, error, reload } = useApi<{ waiting: Proof[]; recent: Proof[] }>("admin/payments");
    const count = data?.waiting.length ?? 0;
    return (
        <AdminShell title="Payments to Verify">
            {!data ? <Loading error={error} retry={reload} /> : (
                <>
                    <DarkTable title="New Payments" badge={`${count} new ${count === 1 ? "payment" : "payments"}`} head={HEAD} empty={!count && "Nothing to check. New payments show here. To add one that a customer made at the office, open the customer."}>
                        {data.waiting.map((proof) => <Row key={proof.id} proof={proof} />)}
                    </DarkTable>
                    {data.recent.length > 0 && (
                        <DarkTable title="Checked Recently" badge={`Last ${data.recent.length}`} head={HEAD}>
                            {data.recent.map((proof) => <Row key={proof.id} proof={proof} />)}
                        </DarkTable>
                    )}
                </>
            )}
        </AdminShell>
    );
}
