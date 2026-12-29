"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { withAddressId } from "@/components/portal/AddressId";
import { CustomerShell } from "@/components/portal/CustomerShell";
import { isOnline, MethodPicker, PaymentForm } from "@/components/portal/PaymentForm";
import { CopyRow, Loading, Note } from "@/components/portal/ui";
import { useApi, type PaymentMethod, type Person, type PlanKind } from "@/lib/portal/api";
import { formatAccountNumber, formatDay } from "@/lib/portal/format";
import { methodsFor } from "@/lib/portal/methods";
import { formatINR } from "@/lib/formatCurrency";

interface Pay {
    customer: Person;
    kind: PlanKind;
    month: number;
    amount: number;
    dueOn: string | null;
    payTo:
        | { type: "upi"; upiId: string; name: string; link: string; qr: string }
        | { type: "bank"; holder: string; bankName: string; number: string; ifsc: string }
        | null;
    /** Whom to write a cheque to. Empty until the office has added it. */
    chequeName: string;
}

export default withAddressId(function PayPage({ id }) {
    const { data, error, reload } = useApi<Pay>(`pay/${id}`);
    return (
        <CustomerShell name={data?.customer.name ?? "My Account"}>
            <Link href="/dashboard" className="text-sm font-bold text-neutral-600 hover:text-orange-600">← My Dashboard</Link>
            {data ? <Pay key={id} id={id} pay={data} /> : <Loading error={error} retry={reload} />}
        </CustomerShell>
    );
});

function Pay({ id, pay }: { id: string; pay: Pay }) {
    const router = useRouter();
    const methods = methodsFor(pay.kind);
    const [method, setMethod] = useState<PaymentMethod>(methods[0]);
    const online = isOnline(method);
    return (
        <>
            <section className="bg-white rounded-[2rem] shadow-sm p-6 md:px-10">
                <MethodPicker question="How Are You Paying?" methods={methods} value={method} onChange={setMethod} />
            </section>
            {online && !pay.payTo ? (
                <Note>SIRE India hasn&apos;t added its payment details here yet. Please don&apos;t send money now. Contact the office first.</Note>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-6 items-start">
                    {online && pay.payTo ? <PayTo pay={pay} payTo={pay.payTo} /> : <PayAtOffice pay={pay} cheque={method === "cheque"} />}
                    <Step number={2} title={online ? "Send Payment Proof" : "Tell the Office"}>
                        <div className="mt-4">
                            <PaymentForm key={online ? "online" : method} path={`pay/${id}`} method={method} button="Submit" done={() => router.replace("/dashboard")} />
                        </div>
                    </Step>
                </div>
            )}
        </>
    );
}

function PayAtOffice({ pay, cheque }: { pay: Pay; cheque: boolean }) {
    return (
        <Step number={1} title={<>{cheque ? "Give a Cheque for" : "Give"} <Amount of={pay.amount} />{!cheque && " in Cash"}</>}>
            <p className="text-neutral-600 mb-4">{pay.kind === "card" ? `Month ${pay.month}, due ${formatDay(pay.dueOn)}` : "Only once, for your Monthly Income Plan"}</p>
            {cheque && pay.chequeName && (
                <div className="border border-neutral-200 rounded-2xl px-5 mb-4"><CopyRow label="Write the Cheque to" value={pay.chequeName} /></div>
            )}
            <Note>{cheque ? "Give the cheque to the SIRE India office, then fill in Step 2." : "Give the money to the SIRE India office and ask for a receipt, then fill in Step 2."}</Note>
        </Step>
    );
}

const Amount = ({ of }: { of: number }) => <span className="font-sans font-extrabold">{formatINR(of)}</span>;

function Step({ number, title, children }: { number: number; title: React.ReactNode; children: React.ReactNode }) {
    return (
        <section className="bg-white rounded-[2rem] shadow-sm p-6 md:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">Step {number}</p>
            <h1 className="text-3xl font-bold tracking-tight mb-1">{title}</h1>
            {children}
        </section>
    );
}

function PayTo({ pay, payTo }: { pay: Pay; payTo: NonNullable<Pay["payTo"]> }) {
    const amount = <Amount of={pay.amount} />;
    if (payTo.type === "bank") {
        return (
            <Step number={1} title={<>Send {amount}</>}>
                <p className="text-neutral-600 mb-4">By bank transfer (NEFT / RTGS)</p>
                <div className="border border-neutral-200 rounded-2xl px-5 mb-4">
                    <CopyRow label="Account Name" value={payTo.holder} />
                    <CopyRow label="Bank" value={payTo.bankName} />
                    <CopyRow label="Account Number" value={formatAccountNumber(payTo.number)} copy={payTo.number} />
                    <CopyRow label="IFSC Code" value={payTo.ifsc} />
                </div>
                <Note>One UPI payment is usually limited to ₹1,00,000. For a bigger amount, use a bank transfer.</Note>
            </Step>
        );
    }
    return (
        <Step number={1} title={<>Pay {amount}</>}>
            <p className="text-neutral-600 mb-4">Month {pay.month}, due {formatDay(pay.dueOn)}</p>
            {/* eslint-disable-next-line @next/next/no-img-element -- made by the server for this payment, nothing to optimise */}
            <img src={payTo.qr} alt={`QR code to pay ${formatINR(pay.amount)} to ${payTo.name}`} className="w-64 h-64 mx-auto border border-neutral-200 rounded-2xl p-2" />
            <a href={payTo.link} className="md:hidden mt-4 block text-center rounded-xl bg-orange-600 text-white font-bold py-4">Open my UPI app</a>
            <div className="border border-neutral-200 rounded-2xl px-5 mt-4">
                <CopyRow label="UPI ID" value={payTo.upiId} />
            </div>
            <p className="mt-3 text-sm text-neutral-500">Check that your UPI app shows <b>{payTo.name}</b> before you pay.</p>
        </Step>
    );
}
