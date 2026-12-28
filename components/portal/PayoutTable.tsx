"use client";

import { Cell, DarkTable, Status } from "@/components/portal/ui";
import type { Payout } from "@/lib/portal/api";
import { formatDay } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

export const sum = (items: { amount: number }[]) => items.reduce((total, item) => total + item.amount, 0);

/** The 20 payouts, in two halves side by side on a wide screen. */
export function PayoutTable({ payouts }: { payouts: Payout[] }) {
    const half = Math.ceil(payouts.length / 2);
    return (
        <section className="space-y-3">
            <div className="bg-[#5c8a3c] rounded-3xl px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wide lining-nums">{payouts.length}-Month Payout Schedule</h2>
                <span className="bg-white/10 px-4 py-2 rounded-lg text-white text-sm font-medium">Total in {payouts.length} months: {formatINR(sum(payouts))}</span>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 items-start">
                {[payouts.slice(0, half), payouts.slice(half)].map((part, i) => (
                    <DarkTable key={i} head={["Month", "Payout Date", ">Amount", "Transaction ID", "Status"]}>
                        {part.map((payout) => (
                            <tr key={payout.id}>
                                <Cell className="font-bold text-white">Month {payout.month}</Cell>
                                <Cell mono>{formatDay(payout.dueOn)}</Cell>
                                <Cell mono right>{formatINR(payout.amount)}</Cell>
                                <Cell className="font-mono text-xs">{payout.transactionId}</Cell>
                                <Cell><Status value={payout.status === "next" ? "nextPayout" : payout.status} /></Cell>
                            </tr>
                        ))}
                    </DarkTable>
                ))}
            </div>
        </section>
    );
}
