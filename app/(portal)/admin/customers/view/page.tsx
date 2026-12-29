"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { withAddressId } from "@/components/portal/AddressId";
import { AdminShell } from "@/components/portal/AdminShell";
import { LoginDetailsDialog, ReasonDialog } from "@/components/portal/AdminDialogs";
import { BankForm } from "@/components/portal/BankForm";
import { Today } from "@/components/portal/CustomerShell";
import { MarkPaidDialog } from "@/components/portal/MarkPaidDialog";
import { MethodPicker, PaymentForm } from "@/components/portal/PaymentForm";
import { PayoutTable, sum } from "@/components/portal/PayoutTable";
import { BigButton, Cell, DarkTable, Field, Loading, Modal, PaidBy, PillButton, PillLink, Problem, Progress, Status, TextButton, Tile } from "@/components/portal/ui";
import { post, useAction, useApi, type Bank, type Instalment, type Payout, type Person, type Plan, type PlanKind, type Referrer } from "@/lib/portal/api";
import { formatAccountNumber, formatDay, formatMobile, formatTime, PLAN_NAME } from "@/lib/portal/format";
import { methodsFor } from "@/lib/portal/methods";
import { formatINR } from "@/lib/formatCurrency";

interface CustomerPage {
    today: string;
    customer: Person;
    referredBy: Referrer | null;
    plans: Plan[];
    bank: Bank | null;
    history: { id: number; at: string; by: string; text: string }[];
}

type Open = { type: "bank" | "password" | "referrer" } | { type: "add"; kind: PlanKind; item: Instalment } | { type: "pay" | "undo"; payout: Payout } | null;

export default withAddressId(function CustomerDetailPage({ id }) {
    const path = `admin/customers/${encodeURIComponent(id)}`;
    const { data, error, reload } = useApi<CustomerPage>(path);
    const [open, setOpen] = useState<Open>(null);
    const [password, setPassword] = useState("");
    const close = () => setOpen(null);
    const done = () => { close(); reload(); };

    if (!data) return <AdminShell><Loading error={error} retry={reload} /></AdminShell>;
    const { customer, referredBy, plans, bank, history } = data;
    const payout = open && "payout" in open ? open.payout : null;

    return (
        <AdminShell
            title={customer.name} note={`${customer.id}, ${formatMobile(customer.mobile)}`}
            side={<Today day={formatDay(data.today)} />}
        >
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-2">
                <Link href="/admin/customers" className="text-sm font-bold text-neutral-600 hover:text-orange-600">← Customers</Link>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="text-sm text-neutral-600">
                        Came through:{" "}
                        {referredBy ? <Link href={`/admin/referrals/view?id=${referredBy.id}`} className="font-bold text-black hover:text-orange-600">{referredBy.name}, {referredBy.code}</Link> : "no one"}
                        <TextButton onClick={() => setOpen({ type: "referrer" })} className="ml-3" aria-label="Change who the customer came through">Change</TextButton>
                    </span>
                    <TextButton onClick={() => setOpen({ type: "password" })}>Make a new password</TextButton>
                </div>
            </div>

            {plans.map((plan) => plan.kind === "card" ? (
                <CardPlan key={plan.id} plan={plan} add={(item) => setOpen({ type: "add", kind: "card", item })} />
            ) : (
                <IncomePlan
                    key={plan.id} plan={plan} bank={bank} editBank={() => setOpen({ type: "bank" })}
                    add={(item) => setOpen({ type: "add", kind: "income", item })}
                    pay={(p) => setOpen({ type: "pay", payout: p })} undo={(p) => setOpen({ type: "undo", payout: p })}
                />
            ))}

            <DarkTable title="History" badge="Who did what, and when" head={["When", "Who", "What"]} empty={!history.length && "Nothing yet."}>
                {history.map((event) => (
                    <tr key={event.id}>
                        <Cell className="font-mono">{formatTime(event.at)}</Cell>
                        <Cell className="font-bold text-white">{event.by}</Cell>
                        <Cell className="whitespace-normal min-w-72">{event.text}</Cell>
                    </tr>
                ))}
            </DarkTable>

            {open?.type === "bank" && (
                <Modal title="Payout Bank Account" note={`Check with ${customer.name} by phone before you change this.`} close={close}>
                    <BankForm path={`${path}/bank`} bank={bank} done={done} />
                </Modal>
            )}
            {open?.type === "referrer" && (
                <Modal title="Came Through" note={`Who brought ${customer.name} to SIRE India?`} close={close}>
                    <ReferrerForm path={`${path}/referrer`} code={referredBy?.code ?? ""} done={done} />
                </Modal>
            )}
            {open?.type === "password" && <NewPassword path={path} name={customer.name} close={close} done={(made) => { close(); setPassword(made); reload(); }} />}
            {open?.type === "add" && <AddPayment kind={open.kind} item={open.item} name={customer.name} close={close} />}
            {password && <LoginDetailsDialog customer={customer} password={password} close={() => setPassword("")} />}
            {open?.type === "pay" && payout && <MarkPaidDialog payout={payout} name={customer.name} bank={bank} close={close} done={done} />}
            {open?.type === "undo" && payout && (
                <ReasonDialog
                    title="Undo Paid" note={`Month ${payout.month}, ${formatINR(payout.amount)} goes back to unpaid.`} button="Undo"
                    action={async (reason) => { await post(`admin/payouts/${payout.id}/undo`, { reason }); done(); }} close={close}
                />
            )}
        </AdminShell>
    );
});

function ReferrerForm({ path, code: saved, done }: { path: string; code: string; done: () => void }) {
    const [code, setCode] = useState(saved);
    const { busy, error, run } = useAction();
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => { await post(path, { code }); done(); });
    };
    return (
        <form onSubmit={submit} className="space-y-5">
            <Field label="Referral Code" value={code} onChange={(e) => setCode(e.target.value)} required={false} maxLength={20} autoComplete="off" hint="Leave it empty if no one brought them." />
            <Problem>{error}</Problem>
            <BigButton busy={busy}>Save</BigButton>
        </form>
    );
}

function NewPassword({ path, name, close, done }: { path: string; name: string; close: () => void; done: (password: string) => void }) {
    const { busy, error, run } = useAction();
    return (
        <Modal title="New Password" note={`${name}'s old password stops working at once. Make sure it's really them asking.`} close={close}>
            <Problem>{error}</Problem>
            <BigButton type="button" busy={busy} onClick={() => run(async () => done((await post<{ password: string }>(`${path}/password`)).password))}>
                Make New Password
            </BigButton>
        </Modal>
    );
}

/** For cash, a cheque, or a screenshot that the customer gave to the office instead of sending it here. */
function AddPayment({ kind, item, name, close }: { kind: PlanKind; item: Instalment; name: string; close: () => void }) {
    const router = useRouter();
    const methods = methodsFor(kind);
    const [method, setMethod] = useState(methods[1]);
    return (
        <Modal title="Add a Payment" note={`${name}, ${kind === "card" ? `Month ${item.month}` : PLAN_NAME.income}, ${formatINR(item.amount)}`} close={close}>
            <MethodPicker methods={methods} value={method} onChange={setMethod} />
            <PaymentForm key={method} path={`admin/pay/${item.id}`} method={method} button="Add and Check" done={(proofId) => router.push(`/admin/payments/check?id=${proofId}`)} />
        </Modal>
    );
}

function CardPlan({ plan, add }: { plan: Plan; add: (item: Instalment) => void }) {
    const paid = plan.instalments.filter((i) => i.status === "done");
    const total = sum(plan.instalments);
    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">{PLAN_NAME.card}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
                <Tile label="Monthly payment" value={formatINR(plan.amount)} note={`for ${plan.instalments.length} months`} />
                <Tile label="Paid so far" value={formatINR(sum(paid))} note={`of ${formatINR(total)}`}><Progress part={paid.length} whole={plan.instalments.length} /></Tile>
                <Tile label="Total they receive" value={formatINR(total + plan.bonus)} note={`with the ${formatINR(plan.bonus)} bonus, after all ${plan.instalments.length} payments`} />
            </div>
            <DarkTable head={["Month", "Due Date", ">Amount", "Paid By", "Status", ""]}>
                {plan.instalments.map((item) => (
                    <tr key={item.id} className="h-12">
                        <Cell className="font-bold text-white">Month {item.month}</Cell>
                        <Cell mono>{formatDay(item.dueOn)}</Cell>
                        <Cell mono right>{formatINR(item.amount)}</Cell>
                        <Cell><PaidBy {...item} /></Cell>
                        <Cell><Status value={item.status} /></Cell>
                        <Cell>
                            {item.canPay ? <PillButton onClick={() => add(item)}>Add Payment</PillButton>
                                : item.proofId ? <PillLink href={`/admin/payments/check?id=${item.proofId}`}>{item.status === "pending" ? "Check" : "Open"}</PillLink> : " "}
                        </Cell>
                    </tr>
                ))}
            </DarkTable>
        </section>
    );
}

function IncomePlan({ plan, bank, editBank, add, pay, undo }: {
    plan: Plan;
    bank: Bank | null;
    editBank: () => void;
    add: (item: Instalment) => void;
    pay: (payout: Payout) => void;
    undo: (payout: Payout) => void;
}) {
    const [payment] = plan.instalments;
    const payouts = plan.payouts ?? [];
    const paid = payouts.filter((p) => p.status === "paid");
    const left = payouts.filter((p) => p.status !== "paid");
    const lastPaid = paid.at(-1);
    return (
        <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
                <h2 className="text-2xl font-bold tracking-tight">{PLAN_NAME.income}</h2>
                {payment.proofId && <Link href={`/admin/payments/check?id=${payment.proofId}`} className="text-sm font-bold underline underline-offset-4 text-neutral-600 hover:text-orange-600">See the payment</Link>}
                {payment.canPay && <PillButton onClick={() => add(payment)}>Add Payment</PillButton>}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Tile label="Invested" value={formatINR(plan.amount)} note={plan.startedOn ? `on ${formatDay(plan.startedOn)}` : <Status light value={payment.status} />} />
                <Tile label="Paid out so far" value={formatINR(sum(paid))} note={`${paid.length} of 20 months`}>
                    {lastPaid && <TextButton onClick={() => undo(lastPaid)}>Undo Month {lastPaid.month}</TextButton>}
                </Tile>
                <Tile label="Still to pay" value={payouts.length ? formatINR(sum(left)) : "–"} note={payouts.length ? `${left.length} months left` : "Starts after the payment is received"} />
                <Tile label="Next payout" value={left[0] ? formatDay(left[0].dueOn) : "–"} note={left[0] && formatINR(left[0].amount)}>
                    {left[0]?.canMark && <PillButton onClick={() => pay(left[0])}>Mark as Paid</PillButton>}
                </Tile>
                <div className="bg-white rounded-3xl shadow-sm px-6 py-5 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">Customer bank account</p>
                    {bank ? (
                        <>
                            <p className="mt-1 text-lg font-bold break-words">{formatAccountNumber(bank.number)}</p>
                            <p className="text-sm text-neutral-500">{bank.holder}, {bank.bankName}, {bank.ifsc}</p>
                        </>
                    ) : <p className="mt-1 text-lg font-bold">Not added yet</p>}
                    <TextButton onClick={editBank} className="mt-2">{bank ? "Change" : "Add"}</TextButton>
                </div>
            </div>
            {payouts.length > 0 && <PayoutTable payouts={payouts} />}
        </section>
    );
}
