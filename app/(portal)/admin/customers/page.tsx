"use client";

import { useState } from "react";
import { AdminShell } from "@/components/portal/AdminShell";
import { Today } from "@/components/portal/CustomerShell";
import { Cell, DarkTable, Loading, PillLink, Status } from "@/components/portal/ui";
import { useApi, type InstalmentStatus, type Person, type PlanKind } from "@/lib/portal/api";
import { formatDay, formatMonth, PLAN_NAME } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";
import { cn } from "@/lib/utils";

interface Row {
    planId: number;
    customer: Person;
    amount: number;
    startedOn: string | null;
    status: InstalmentStatus;
    paid: number;
    months: number;
    month?: number;
    next?: { dueOn: string; amount: number } | null;
}

interface Customers {
    today: string;
    counts: Record<PlanKind, number>;
    customers: Row[];
}

const HEAD: Record<PlanKind, string[]> = {
    card: ["Customer", "User ID", ">Monthly Payment", "Payments Done", "Month", "Status", ""],
    income: ["Customer", "User ID", ">Invested", "Start Date", "Payouts Paid", "Next Payout", ""],
};

export default function CustomersPage() {
    const [plan, setPlan] = useState<PlanKind>("card");
    const [typed, setTyped] = useState("");
    const [search, setSearch] = useState("");
    const { data, error, reload } = useApi<Customers>(`admin/customers?${new URLSearchParams({ plan, q: search })}`);

    return (
        <AdminShell title="Customers" side={data && <Today day={formatDay(data.today)} />}>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                    {(["card", "income"] as const).map((kind) => (
                        <button
                            key={kind} type="button" aria-pressed={plan === kind} onClick={() => setPlan(kind)}
                            className={cn("rounded-full px-5 py-2 text-sm font-semibold border", plan === kind ? "bg-amber-600 border-amber-600 text-white" : "bg-white border-stone-200 text-stone-600")}
                        >
                            {PLAN_NAME[kind]}{data && ` (${data.counts[kind]})`}
                        </button>
                    ))}
                </div>
                <form onSubmit={(e) => { e.preventDefault(); setSearch(typed); }} role="search" className="flex gap-2">
                    <input
                        type="search" aria-label="Search customers" placeholder="Name, User ID or mobile" value={typed}
                        onChange={(e) => { setTyped(e.target.value); if (!e.target.value) setSearch(""); }}
                        className="h-10 w-64 rounded-full border border-stone-200 bg-white px-5 text-sm outline-none focus:border-orange-500"
                    />
                    <button className="rounded-full bg-stone-900 text-white text-sm font-bold px-5">Search</button>
                </form>
            </div>

            {!data ? <Loading error={error} retry={reload} /> : (
                <DarkTable
                    title={`${PLAN_NAME[plan]} Customers`} badge={plan === "card" ? formatMonth(data.today) : `${data.counts.income} in total`}
                    head={HEAD[plan]} empty={!data.customers.length && (search ? "No customer matches that search." : "No customers yet.")}
                >
                    {data.customers.map((row) => (
                        <tr key={row.planId} className="h-16">
                            <Cell className="font-bold text-white text-base">{row.customer.name}</Cell>
                            <Cell className="font-mono text-amber-500">{row.customer.id}</Cell>
                            <Cell mono right>{formatINR(row.amount)}</Cell>
                            {plan === "card" ? (
                                <>
                                    <Cell>{row.paid} of {row.months}</Cell>
                                    <Cell>Month {row.month}</Cell>
                                    <Cell><Status value={row.status} /></Cell>
                                </>
                            ) : (
                                <>
                                    <Cell mono={!!row.startedOn}>{row.startedOn ? formatDay(row.startedOn) : <Status value={row.status} />}</Cell>
                                    <Cell>{row.startedOn && `${row.paid} of ${row.months}`}</Cell>
                                    <Cell mono>{row.next && <>{formatDay(row.next.dueOn)} <span className="ml-3 text-amber-500">{formatINR(row.next.amount)}</span></>}</Cell>
                                </>
                            )}
                            <Cell><PillLink href={`/admin/customers/view?id=${row.customer.id}`}>Open</PillLink></Cell>
                        </tr>
                    ))}
                </DarkTable>
            )}
        </AdminShell>
    );
}
