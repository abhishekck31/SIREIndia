"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { withAddressId } from "@/components/portal/AddressId";
import { CustomerShell } from "@/components/portal/CustomerShell";
import { BigButton, CopyRow, Field, Label, Loading, Note, Problem } from "@/components/portal/ui";
import { ApiError, post, useAction, useApi, type Person, type PlanKind } from "@/lib/portal/api";
import { formatAccountNumber, formatDay } from "@/lib/portal/format";
import { shrinkImage } from "@/lib/portal/shrinkImage";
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
}

export default withAddressId(function PayPage({ id }) {
    const { data, error, reload } = useApi<Pay>(`pay/${id}`);
    return (
        <CustomerShell name={data?.customer.name ?? "My Account"}>
            <Link href="/dashboard" className="text-sm font-bold text-neutral-600 hover:text-orange-600">← My Dashboard</Link>
            {!data ? <Loading error={error} retry={reload} /> : !data.payTo ? (
                <div className="max-w-xl mx-auto py-16"><Note>SIRE India hasn&apos;t added its payment details here yet. Please don&apos;t pay now. Contact the office first.</Note></div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-6 items-start">
                    <PayTo pay={data} payTo={data.payTo} />
                    <ProofForm id={id} />
                </div>
            )}
        </CustomerShell>
    );
});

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
    const amount = <span className="font-sans font-extrabold">{formatINR(pay.amount)}</span>;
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

function ProofForm({ id }: { id: string }) {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [transactionId, setTransactionId] = useState("");
    const { busy, error, run } = useAction();

    useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

    const choose = (chosen: File | undefined) => {
        if (!chosen) return;
        setFile(chosen);
        setPreview(URL.createObjectURL(chosen));
    };
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            if (!file) throw new ApiError("Please add the payment screenshot.", 400);
            const form = new FormData();
            form.set("transactionId", transactionId);
            form.set("screenshot", await shrinkImage(file), "screenshot.jpg");
            await post(`pay/${id}`, form);
            router.replace("/dashboard");
        });
    };

    return (
        <Step number={2} title="Send Payment Proof">
            <form onSubmit={submit} className="space-y-6 mt-4">
                <div>
                    <Label htmlFor="screenshot">Payment Screenshot</Label>
                    <label htmlFor="screenshot" className="flex flex-col items-center justify-center gap-2 h-56 rounded-2xl border-2 border-dashed border-stone-300 hover:border-orange-500 bg-white cursor-pointer overflow-hidden focus-within:border-orange-500">
                        {preview ? (
                            // eslint-disable-next-line @next/next/no-img-element -- a file on the customer's own phone
                            <img src={preview} alt="The screenshot you chose" className="h-full w-full object-contain" />
                        ) : (
                            <><Upload className="h-10 w-10 text-orange-600" aria-hidden /><span className="font-semibold">Upload Screenshot</span></>
                        )}
                        <input id="screenshot" type="file" accept="image/*" className="sr-only" onChange={(e) => choose(e.target.files?.[0])} />
                    </label>
                </div>
                <Field
                    label="Transaction ID / UTR Number" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter the transaction ID" autoComplete="off" maxLength={50}
                />
                <Problem>{error}</Problem>
                <BigButton color="orange" busy={busy}>Submit</BigButton>
            </form>
        </Step>
    );
}
