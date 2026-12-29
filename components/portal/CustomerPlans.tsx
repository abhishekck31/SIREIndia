"use client";

import { sum, PayoutTable } from "@/components/portal/PayoutTable";
import { Cell, DarkTable, PillLink, Problem, Progress, Status, Tile } from "@/components/portal/ui";
import type { Bank, Instalment, Plan } from "@/lib/portal/api";
import { formatDay } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

const payLink = (item: Instalment) => `/dashboard/pay?id=${item.id}`;
const paidOf = (plan: Plan) => plan.instalments.filter((i) => i.status === "done");
const nextOf = (plan: Plan) => plan.instalments.find((i) => i.status !== "done" && i.status !== "pending");
/** The oldest payment that was sent back, so the customer sees why. */
const sentBack = (plan: Plan) => plan.instalments.find((i) => i.status === "sentBack");

function SentBack({ plan }: { plan: Plan }) {
    const item = sentBack(plan);
    if (!item) return null;
    return (
        <Problem>
            {plan.kind === "card" ? `Your Month ${item.month} payment` : "Your payment"} could not be verified. {item.reason}{" "}
            Please check it and send the proof again.
        </Problem>
    );
}

export function CardPlan({ plan }: { plan: Plan }) {
    const paid = paidOf(plan);
    const next = nextOf(plan);
    const total = sum(plan.instalments);
    return (
        <section className="space-y-4">
            <SentBack plan={plan} />
            <div className="grid grid-cols-1 xl:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
                <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-4">
                    <Tile label="Monthly payment" value={formatINR(plan.amount)} note={`for ${plan.instalments.length} months`} />
                    <Tile label="Paid so far" value={formatINR(sum(paid))} note={`of ${formatINR(total)}`}>
                        <Progress part={paid.length} whole={plan.instalments.length} />
                    </Tile>
                    {next ? (
                        <Tile label="Next payment" value={formatDay(next.dueOn)} note={formatINR(next.amount)}>
                            {next.canPay && <PillLink href={payLink(next)}>Pay Now</PillLink>}
                        </Tile>
                    ) : (
                        <Tile label="Total you receive" value={formatINR(total + plan.bonus)} note={`with your ${formatINR(plan.bonus)} bonus`} />
                    )}
                </div>
                <DarkTable
                    title="My Card Scheme" badge={`${plan.instalments.length} monthly payments`}
                    head={["Month", "Due Date", ">Amount", "Transaction ID", "Status", ""]}
                >
                    {plan.instalments.map((item) => (
                        <tr key={item.id} className="h-12">
                            <Cell className="font-bold text-white">Month {item.month}</Cell>
                            <Cell mono>{formatDay(item.dueOn)}</Cell>
                            <Cell mono right>{formatINR(item.amount)}</Cell>
                            <Cell className="font-mono">{item.transactionId}</Cell>
                            <Cell><Status value={item.status} /></Cell>
                            <Cell>{item.canPay ? <PillLink href={payLink(item)}>Pay Now</PillLink> : " "}</Cell>
                        </tr>
                    ))}
                </DarkTable>
            </div>
        </section>
    );
}

export function IncomePlan({ plan, bank }: { plan: Plan; bank: Bank | null }) {
    const payouts = plan.payouts ?? [];
    if (!payouts.length) return <IncomePlanStart plan={plan} />;

    const paid = payouts.filter((p) => p.status === "paid");
    const left = payouts.filter((p) => p.status !== "paid");
    return (
        <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">My Monthly Income Plan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Tile label="Invested" value={formatINR(plan.amount)} note={`on ${formatDay(plan.startedOn)}`} />
                <Tile label="Received so far" value={formatINR(sum(paid))} note={`${paid.length} of ${payouts.length} months`} />
                <Tile label="Still to come" value={formatINR(sum(left))} note={`${left.length} months left`} />
                <Tile label="Next payout" value={left[0] ? formatDay(left[0].dueOn) : "All done"} note={left[0] && formatINR(left[0].amount)} />
                <Tile label="My bank account" value={bank?.number ?? "Not added"} note={bank?.bankName} />
            </div>
            <PayoutTable payouts={payouts} />
        </section>
    );
}

/** Before SIRE India has confirmed the money. */
function IncomePlanStart({ plan }: { plan: Plan }) {
    const [payment] = plan.instalments;
    return (
        <section className="space-y-4">
            <SentBack plan={plan} />
            <DarkTable
                title="My Monthly Income Plan" badge="20 monthly payouts"
                head={["Plan", ">Investment", "Payment", "Transaction ID", "Status", ""]}
            >
                <tr className="h-20">
                    <Cell className="font-bold text-white">Monthly Income Plan</Cell>
                    <Cell mono right className="text-lg">{formatINR(plan.amount)}</Cell>
                    <Cell>Only once</Cell>
                    <Cell className="font-mono">{payment.transactionId}</Cell>
                    <Cell><Status value={payment.status} /></Cell>
                    <Cell>{payment.canPay ? <PillLink href={payLink(payment)}>Pay Now</PillLink> : " "}</Cell>
                </tr>
            </DarkTable>
            <div className="bg-white rounded-3xl shadow-sm p-8 text-center">
                <h3 className="text-xl font-bold">Payout Schedule</h3>
                <p className="mt-1 text-neutral-600">Your 20 payout dates will show here after SIRE India receives your payment.</p>
                {payment.canPay && <p className="mt-5 md:hidden"><PillLink href={payLink(payment)}>Pay Now</PillLink></p>}
            </div>
        </section>
    );
}

/** One box for each plan, for a customer who has more than one. */
export function PlanSummary({ plan }: { plan: Plan }) {
    const card = plan.kind === "card";
    const payouts = plan.payouts ?? [];
    const waiting = !card && !payouts.length;
    const all = card ? plan.instalments : payouts;
    const done = card ? paidOf(plan) : payouts.filter((p) => p.status === "paid");
    const next = card ? nextOf(plan) : payouts.find((p) => p.status !== "paid");
    const rows = [
        card
            ? ["Monthly payment", formatINR(plan.amount), `for ${all.length} months`]
            : ["Invested", formatINR(plan.amount), plan.startedOn ? `on ${formatDay(plan.startedOn)}` : ""],
        [card ? "Paid so far" : "Received so far", formatINR(sum(done)), waiting ? "" : `of ${formatINR(sum(all))}, ${done.length} of ${all.length} months`],
        [card ? "Next payment" : "Next payout", next ? formatDay(next.dueOn) : waiting ? "After your payment is verified" : "All done", next ? formatINR(next.amount) : ""],
    ];
    return (
        <a href={`#plan-${plan.id}`} className="block bg-white rounded-[2rem] shadow-sm overflow-hidden">
            <h2 className={`px-8 py-5 text-2xl font-bold tracking-tight text-white ${card ? "bg-amber-600" : "bg-[#5c8a3c]"}`}>
                My {card ? "Card Scheme" : "Monthly Income Plan"}
            </h2>
            <div className="px-8 py-4">
                {rows.map(([label, value, note]) => (
                    <div key={label} className="py-3 border-t border-neutral-100 first:border-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">{label}</p>
                        <p className="text-2xl font-bold tracking-tight">{value} <span className="text-base font-medium text-neutral-500 tracking-normal">{note}</span></p>
                    </div>
                ))}
                <div className="py-3"><Progress part={done.length} whole={all.length || 1} /></div>
            </div>
        </a>
    );
}
