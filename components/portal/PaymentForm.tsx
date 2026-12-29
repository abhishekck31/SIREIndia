"use client";

import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { BigButton, Field, Label, Note, Problem } from "@/components/portal/ui";
import { ApiError, post, useAction, type PaymentMethod } from "@/lib/portal/api";
import { METHOD_NAME } from "@/lib/portal/methods";
import { shrinkImage } from "@/lib/portal/shrinkImage";
import { cn } from "@/lib/utils";

export const isOnline = (method: PaymentMethod) => method === "upi" || method === "bank";

const PICTURE: Record<PaymentMethod, { label: string; add: string }> = {
    upi: { label: "Payment Screenshot", add: "Upload Screenshot" },
    bank: { label: "Payment Screenshot", add: "Upload Screenshot" },
    cash: { label: "Picture of the Receipt (if you have one)", add: "Add a Picture" },
    cheque: { label: "Picture of the Cheque (if you have one)", add: "Add a Picture" },
};

/** UPI or bank transfer, cash, or cheque. */
export function MethodPicker({ question = "Paid By", methods, value, onChange }: {
    question?: string;
    methods: PaymentMethod[];
    value: PaymentMethod;
    onChange: (method: PaymentMethod) => void;
}) {
    return (
        <fieldset>
            <legend className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">{question}</legend>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {methods.map((method) => (
                    <label
                        key={method}
                        className={cn(
                            "flex items-center justify-center min-h-14 px-2 rounded-xl border bg-white text-center font-semibold cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                            value === method ? "border-orange-600 bg-orange-50 ring-1 ring-orange-600" : "border-neutral-200",
                        )}
                    >
                        <input type="radio" name="method" checked={value === method} className="sr-only" onChange={() => onChange(method)} />
                        {METHOD_NAME[method]}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

/** What the office needs to check a payment. Customers use it for themselves, and the office for a customer. */
export function PaymentForm({ path, method, button, done }: {
    path: string;
    method: PaymentMethod;
    button: string;
    done: (proofId: number) => void;
}) {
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
            if (!file && isOnline(method)) throw new ApiError("Please add the payment screenshot.", 400);
            const form = new FormData();
            form.set("method", method);
            form.set("transactionId", transactionId);
            if (file) form.set("screenshot", await shrinkImage(file), "screenshot.jpg");
            const { proofId } = await post<{ proofId: number }>(path, form);
            done(proofId);
        });
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <Label htmlFor="screenshot">{PICTURE[method].label}</Label>
                <label htmlFor="screenshot" className={cn(
                    "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-stone-300 hover:border-orange-500 bg-white cursor-pointer overflow-hidden focus-within:border-orange-500",
                    preview || isOnline(method) ? "h-56" : "h-32",
                )}>
                    {preview ? (
                        // eslint-disable-next-line @next/next/no-img-element -- a file on the person's own phone
                        <img src={preview} alt="The picture you chose" className="h-full w-full object-contain" />
                    ) : (
                        <><Upload className="h-10 w-10 text-orange-600" aria-hidden /><span className="font-semibold">{PICTURE[method].add}</span></>
                    )}
                    <input id="screenshot" type="file" accept="image/*" className="sr-only" onChange={(e) => choose(e.target.files?.[0])} />
                </label>
            </div>
            {isOnline(method) && (
                <Field
                    key="online" label="Transaction ID / UTR Number" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter the transaction ID" autoComplete="off" maxLength={50}
                />
            )}
            {method === "cheque" && (
                <Field
                    key="cheque" label="Cheque Number" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter the 6 digits" autoComplete="off" inputMode="numeric" maxLength={10} hint="The first 6 digits at the bottom of the cheque."
                />
            )}
            {method === "cash" && <Note>No number is needed for cash. The payment counts after the office has checked it.</Note>}
            <Problem>{error}</Problem>
            <BigButton color="orange" busy={busy}>{button}</BigButton>
        </form>
    );
}
