"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { withAddressId } from "@/components/portal/AddressId";
import { AdminShell } from "@/components/portal/AdminShell";
import { ReasonDialog } from "@/components/portal/AdminDialogs";
import { BigButton, Field, Label, Loading, Note, Problem, Status, TextButton } from "@/components/portal/ui";
import { post, proofImage, useAction, useApi, type PaymentMethod, type Person, type PlanKind, type Proof } from "@/lib/portal/api";
import { METHOD_NAME } from "@/lib/portal/methods";
import { formatDay, formatMobile, formatTime, PLAN_NAME } from "@/lib/portal/format";
import { formatINR } from "@/lib/formatCurrency";

interface PaymentPage {
    today: string;
    payment: Proof;
    alsoUsedFor: { customer: Person; kind: PlanKind; month: number }[];
}

export default withAddressId(function PaymentDetailPage({ id }) {
    const { data, error, reload } = useApi<PaymentPage>(`admin/payments/${id}`);
    return (
        <AdminShell>
            <Link href="/admin/payments" className="text-sm font-bold text-neutral-600 hover:text-orange-600">← Payments</Link>
            {data ? <Payment key={data.payment.status} {...data} reload={reload} /> : <Loading error={error} retry={reload} />}
        </AdminShell>
    );
});

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div>
            <Label>{label}</Label>
            <p className="min-h-14 px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50 font-bold text-lg">{children}</p>
        </div>
    );
}

const CHECK: Record<PaymentMethod, string> = {
    upi: "Check that the ID matches the screenshot and the money has reached your account.",
    bank: "Check that the ID matches the screenshot and the money has reached your account.",
    cash: "Check that the office has received the full amount in cash.",
    cheque: "Mark this only after the bank has cleared the cheque and the money is in your account.",
};

function Payment({ today, payment, alsoUsedFor, reload }: PaymentPage & { reload: () => void }) {
    const router = useRouter();
    const income = payment.kind === "income";
    const [receivedOn, setReceivedOn] = useState(payment.sentAt.slice(0, 10) > today ? today : payment.sentAt.slice(0, 10));
    const [asking, setAsking] = useState<"reject" | "undo" | null>(null);
    const { busy, error, run } = useAction();
    const image = proofImage(payment.id);
    const { method } = payment;
    const from = payment.byOffice ? "the office" : payment.customer.name;

    const accept = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            await post(`admin/payments/${payment.id}/accept`, income ? { receivedOn } : {});
            if (income) router.push(`/admin/customers/view?id=${payment.customer.id}`);
            else reload();
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 items-start">
            <section className="bg-stone-900 rounded-[2rem] p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-4">{method === "cash" || method === "cheque" ? "Picture" : "Payment Screenshot"}</p>
                {payment.hasPicture ? <a href={image} target="_blank" rel="noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element -- private, so it must not pass through the image cache */}
                    <img src={image} alt={`Picture sent by ${from}`} className="max-h-[34rem] max-w-full mx-auto rounded-2xl" />
                </a> : <p className="py-10 text-stone-400">No picture was added.</p>}
            </section>

            <form onSubmit={accept} className="bg-white rounded-[2rem] shadow-sm p-6 md:p-10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-3xl font-bold tracking-tight">
                        {payment.customer.name}{" "}
                        <Link href={`/admin/customers/view?id=${payment.customer.id}`} className="font-sans text-lg font-semibold text-neutral-500 underline underline-offset-4">{payment.customer.id}</Link>
                    </h1>
                    <Status light value={payment.status === "accepted" && income ? "received" : payment.status} />
                </div>
                <p className="text-neutral-600 !mt-1">{formatMobile(payment.customer.mobile)}, {payment.byOffice ? "added by the office" : "sent"} {formatTime(payment.sentAt)}</p>
                <div className="grid sm:grid-cols-2 gap-5">
                    <Fact label="Plan">{PLAN_NAME[payment.kind]}</Fact>
                    <Fact label={income ? "Investment" : "Amount"}>{formatINR(payment.amount)}</Fact>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                    {!income && <Fact label="Month">Month {payment.month}, due {formatDay(payment.dueOn)}</Fact>}
                    <Fact label="Paid By">{METHOD_NAME[method]}</Fact>
                </div>
                {payment.transactionId && (
                    <Fact label={method === "cheque" ? "Cheque Number" : "Transaction ID"}><span className="text-2xl tracking-wide break-all">{payment.transactionId}</span></Fact>
                )}

                {alsoUsedFor.length > 0 && (
                    <Problem>
                        This {method === "cheque" ? "cheque number" : "transaction ID"} was also sent for{" "}
                        {alsoUsedFor.map((u) => `${u.customer.name} (${u.customer.id}), ${PLAN_NAME[u.kind]}${u.kind === "card" ? ` Month ${u.month}` : ""}`).join("; ")}.
                    </Problem>
                )}

                {payment.status === "pending" && (
                    <>
                        <Note>{CHECK[method]}</Note>
                        {income && (
                            <Field label="Money Received On" type="date" max={today} value={receivedOn} onChange={(e) => setReceivedOn(e.target.value)} hint="The 20 payout dates are counted from this day." />
                        )}
                        <Problem>{error}</Problem>
                        <BigButton color="green" busy={busy}>{income ? "Mark Payment Received" : "Mark Payment Done"}</BigButton>
                        <p className="text-center"><TextButton onClick={() => setAsking("reject")}>Something is wrong, send it back</TextButton></p>
                    </>
                )}
                {payment.status === "accepted" && <p className="text-center"><TextButton onClick={() => setAsking("undo")}>Marked by mistake? Undo</TextButton></p>}
                {payment.status === "rejected" && <Problem>Sent back to the customer. Reason: {payment.reason}</Problem>}
            </form>

            {asking === "reject" && (
                <ReasonDialog
                    title="Send It Back" note={`${payment.customer.name} will see your reason and can send the proof again.`}
                    button="Send Back" hint="For example: The money has not reached our account."
                    action={async (reason) => { await post(`admin/payments/${payment.id}/reject`, { reason }); router.push("/admin/payments"); }}
                    close={() => setAsking(null)}
                />
            )}
            {asking === "undo" && (
                <ReasonDialog
                    title="Undo" note={income ? "The payment goes back to Verification Pending and the 20-month list is removed." : "The payment goes back to Verification Pending."}
                    button="Undo" action={async (reason) => { await post(`admin/payments/${payment.id}/undo`, { reason }); setAsking(null); reload(); }}
                    close={() => setAsking(null)}
                />
            )}
        </div>
    );
}
