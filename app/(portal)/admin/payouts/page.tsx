"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/portal/AdminShell";
import { Today } from "@/components/portal/CustomerShell";
import { MarkPaidDialog } from "@/components/portal/MarkPaidDialog";
import { sum } from "@/components/portal/PayoutTable";
import { Cell, DarkTable, Loading, PillButton, Status, Tile } from "@/components/portal/ui";
import { useApi, type Bank, type Payout, type Person } from "@/lib/portal/api";
import { formatDay, formatMonth, shiftMonth } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

type DuePayout = Payout & { customer: Person; bank: Bank | null };

const payoutCount = (items: unknown[]) => `${items.length} ${items.length === 1 ? "payout" : "payouts"}`;

export default function PayoutsPage() {
    const [month, setMonth] = useState("");
    const { data, error, reload } = useApi<{ today: string; month: string; payouts: DuePayout[] }>(`admin/payouts${month && `?month=${month}`}`);
    const [open, setOpen] = useState<DuePayout | null>(null);

    const payouts = data?.payouts ?? [];
    const paid = payouts.filter((p) => p.status === "paid");
    const left = payouts.filter((p) => p.status !== "paid");
    const arrow = "rounded-full bg-white border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-700 hover:border-orange-500";

    return (
        <AdminShell title="Payouts Due" note={data && formatMonth(data.month)} side={data && <Today day={formatDay(data.today)} />}>
            {!data ? <Loading error={error} retry={reload} /> : (
                <>
                    <div className="flex gap-2">
                        <button type="button" className={arrow} onClick={() => setMonth(shiftMonth(data.month, -1))}>← Earlier month</button>
                        <button type="button" className={arrow} onClick={() => setMonth(shiftMonth(data.month, 1))}>Later month →</button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                        <Tile label="To pay this month" value={formatINR(sum(payouts))} note={payoutCount(payouts)} />
                        <Tile label="Paid" value={formatINR(sum(paid))} note={payoutCount(paid)} />
                        <Tile label="Still to pay" value={formatINR(sum(left))} note={payoutCount(left)} />
                    </div>
                    <DarkTable
                        head={["Payout Date", "Customer", "Month", ">Amount", "Transaction ID", "Status", ""]}
                        empty={!payouts.length && "No payouts in this month."}
                    >
                        {payouts.map((payout) => (
                            <tr key={payout.id} className="h-16">
                                <Cell mono>{formatDay(payout.dueOn)}</Cell>
                                <Cell><Link href={`/admin/customers/view?id=${payout.customer.id}`} className="font-bold text-white text-base hover:text-amber-500">{payout.customer.name}</Link></Cell>
                                <Cell>Month {payout.month}</Cell>
                                <Cell mono right>{formatINR(payout.amount)}</Cell>
                                <Cell className="font-mono">{payout.transactionId}</Cell>
                                <Cell><Status value={payout.status === "next" ? "nextPayout" : payout.status} /></Cell>
                                <Cell>{payout.canMark ? <PillButton onClick={() => setOpen(payout)}>Mark as Paid</PillButton> : " "}</Cell>
                            </tr>
                        ))}
                    </DarkTable>
                </>
            )}
            {open && (
                <MarkPaidDialog
                    payout={open} name={open.customer.name} bank={open.bank} close={() => setOpen(null)}
                    done={() => { setOpen(null); reload(); }}
                />
            )}
        </AdminShell>
    );
}
