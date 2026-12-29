"use client";

import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import Link from "next/link";
import type { PaymentMethod } from "@/lib/portal/api";
import { METHOD_NAME } from "@/lib/portal/methods";
import { cn } from "@/lib/utils";

/* Building blocks for the customer and admin pages, in the look of the contact page and ReturnsTable. */

const inputClass =
    "w-full h-14 px-4 rounded-xl border border-neutral-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none bg-white text-black";

export function Label({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
    return (
        <label htmlFor={htmlFor} className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
            {children}
        </label>
    );
}

export function Field({ label, hint, ...input }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
    const id = useId();
    return (
        <div>
            <Label htmlFor={id}>{label}</Label>
            <input id={id} required {...input} className={cn(inputClass, input.className)} />
            {hint && <p className="mt-2 text-sm text-neutral-500">{hint}</p>}
        </div>
    );
}

export function SelectField({ label, children, ...select }: { label: string } & SelectHTMLAttributes<HTMLSelectElement>) {
    const id = useId();
    return (
        <div>
            <Label htmlFor={id}>{label}</Label>
            <div className="relative">
                <select id={id} required {...select} className={cn(inputClass, "appearance-none pr-10")}>
                    {children}
                </select>
                <span aria-hidden className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">↓</span>
            </div>
        </div>
    );
}

const buttonColors = {
    black: "bg-black hover:bg-orange-600",
    orange: "bg-orange-600 hover:bg-orange-700",
    green: "bg-[#5c8a3c] hover:bg-[#4b7230]",
    plain: "bg-white !text-neutral-700 border border-neutral-300 hover:bg-neutral-100 !shadow-none",
} as const;

export function BigButton({
    color = "black", busy, children, ...button
}: { color?: keyof typeof buttonColors; busy?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            type="submit"
            {...button}
            disabled={busy || button.disabled}
            className={cn(
                "w-full text-white text-sm font-bold uppercase tracking-widest py-5 rounded-xl transition-colors shadow-lg disabled:opacity-50",
                buttonColors[color], button.className
            )}
        >
            {busy ? "Please wait…" : children}
        </button>
    );
}

const pillClass = "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white whitespace-nowrap transition-colors";

export function PillButton({ green, ...button }: { green?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            type="button"
            {...button}
            className={cn(pillClass, green ? "bg-[#5c8a3c] hover:bg-[#4b7230]" : "bg-amber-600 hover:bg-amber-500", button.className)}
        />
    );
}

export function PillLink({ href, children }: { href: string; children: ReactNode }) {
    return <Link href={href} className={cn(pillClass, "bg-amber-600 hover:bg-amber-500")}>{children}</Link>;
}

export function TextButton(button: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            type="button"
            {...button}
            className={cn("text-sm font-bold underline underline-offset-4 text-neutral-600 hover:text-orange-600", button.className)}
        />
    );
}

export function Problem({ children }: { children?: ReactNode }) {
    if (!children) return null;
    return (
        <p role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">{children}</p>
    );
}

export function Note({ children }: { children: ReactNode }) {
    return <div className="rounded-xl bg-orange-50 border border-orange-200 text-orange-900 px-4 py-3 text-sm leading-relaxed">{children}</div>;
}

export function Loading({ error, retry }: { error?: string; retry: () => void }) {
    if (!error) return <p className="py-24 text-center text-neutral-500" role="status">Loading…</p>;
    return (
        <div className="py-24 max-w-md mx-auto text-center space-y-6">
            <Problem>{error}</Problem>
            <TextButton onClick={retry}>Try again</TextButton>
        </div>
    );
}

/* --- Status ------------------------------------------------------------------------------- */

const STATUS = {
    due: ["Payment Due", "orange"],
    next: ["Next Payment", "sky"],
    upcoming: ["Upcoming", "stone"],
    overdue: ["Overdue", "red"],
    sentBack: ["Please Send Again", "red"],
    pending: ["Verification Pending", "amber"],
    done: ["Payment Done", "green"],
    accepted: ["Payment Done", "green"],
    received: ["Payment Received", "green"],
    rejected: ["Sent Back", "red"],
    paid: ["Paid", "green"],
    dueToday: ["Due Today", "orange"],
    nextPayout: ["Next", "sky"],
} as const;

const onDark = {
    orange: "bg-orange-500/20 text-orange-400", sky: "bg-sky-400/20 text-sky-300", stone: "bg-stone-400/20 text-stone-400",
    red: "bg-red-500/20 text-red-400", amber: "bg-amber-500/20 text-amber-400", green: "bg-green-400/20 text-green-400",
};
const onWhite = {
    orange: "bg-orange-100 text-orange-800", sky: "bg-sky-100 text-sky-800", stone: "bg-stone-100 text-stone-600",
    red: "bg-red-100 text-red-800", amber: "bg-amber-100 text-amber-800", green: "bg-green-100 text-green-800",
};

export function Status({ value, light }: { value: keyof typeof STATUS; light?: boolean }) {
    const [words, color] = STATUS[value];
    return (
        <span className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold font-sans whitespace-nowrap",
            (light ? onWhite : onDark)[color]
        )}>
            <span aria-hidden className="h-2 w-2 rounded-full bg-current" />
            {words}
        </span>
    );
}

/** How a payment was made, with its transaction ID or cheque number below. */
export function PaidBy({ method, transactionId }: { method: PaymentMethod | null; transactionId: string }) {
    if (!method) return <span className="text-stone-500">–</span>;
    return (
        <>
            <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", onDark[METHOD_COLOR[method]])}>{METHOD_NAME[method]}</span>
            {transactionId && <span className="block mt-1 font-mono text-xs">{transactionId}</span>}
        </>
    );
}

const METHOD_COLOR = { upi: "sky", bank: "sky", cash: "green", cheque: "amber" } as const;

/* --- Dark table, as in components/common/ReturnsTable.tsx ------------------------------------ */

export function DarkTable({ title, badge, head, children, empty }: {
    title?: string;
    badge?: ReactNode;
    /** Column names. Start one with ">" to line it up on the right. */
    head: string[];
    children: ReactNode;
    /** Shown instead of rows when there are none. */
    empty?: string | false;
}) {
    return (
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-800 bg-stone-900 min-w-0">
            {title && (
                <div className="bg-[#5c8a3c] px-6 py-4 flex flex-wrap justify-between items-center gap-3">
                    <h2 className="text-xl md:text-2xl font-bold text-white font-heading uppercase tracking-wide">{title}</h2>
                    {badge && <span className="bg-white/10 px-4 py-2 rounded-lg text-white text-sm font-medium">{badge}</span>}
                </div>
            )}
            <div className="h-1 bg-gradient-to-r from-[#5c8a3c] via-yellow-400 to-[#5c8a3c]" />
            {empty ? (
                <p className="px-6 py-14 text-center text-stone-400">{empty}</p>
            ) : (
                <div className="relative overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap border-collapse">
                        <thead>
                            <tr className="bg-[#4a6fa5]/20 text-stone-200 divide-x divide-stone-700">
                                {head.map((name, i) => (
                                    <th key={i} scope="col" className={cn("px-4 py-3 font-normal", name.startsWith(">") && "text-right")}>
                                        {name.replace(/^>/, "") || <span className="sr-only">Action</span>}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-800 text-stone-300 [&>tr]:divide-x [&>tr]:divide-stone-800 [&>tr:nth-child(odd)]:bg-[#5c8a3c]/10 [&>tr:nth-child(even)]:bg-[#5c8a3c]/5">
                            {children}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export function Cell({ children, mono, right, className }: { children?: ReactNode; mono?: boolean; right?: boolean; className?: string }) {
    return (
        <td className={cn("px-4 py-2.5", mono && "font-mono font-bold text-white", right && "text-right", className)}>
            {children || <span className="text-stone-500">–</span>}
        </td>
    );
}

/* --- Cards and dialogs --------------------------------------------------------------------------- */

export function Tile({ label, value, note, children }: { label: string; value: ReactNode; note?: ReactNode; children?: ReactNode }) {
    return (
        <div className="bg-white rounded-3xl shadow-sm px-6 py-5 min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">{label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-black">{value}</p>
            {note && <p className="text-sm text-neutral-500">{note}</p>}
            {children && <div className="mt-3">{children}</div>}
        </div>
    );
}

export function Progress({ part, whole }: { part: number; whole: number }) {
    return (
        <div className="h-2.5 rounded-full bg-stone-200 overflow-hidden" role="img" aria-label={`${part} of ${whole}`}>
            <div className="h-full rounded-full bg-[#5c8a3c]" style={{ width: `${(100 * part) / whole}%` }} />
        </div>
    );
}

/** A dialog. The browser's own <dialog> keeps the focus inside and closes on Escape. */
export function Modal({ title, note, close, children }: { title: string; note?: ReactNode; close?: () => void; children: ReactNode }) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);
    return (
        <dialog
            ref={ref}
            onCancel={(e) => { e.preventDefault(); close?.(); }}
            className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[2rem] bg-white text-black p-8 shadow-2xl backdrop:bg-stone-950/60"
        >
            <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
            {note && <p className="mt-1 text-neutral-600">{note}</p>}
            <div className="mt-6 space-y-5">{children}</div>
            {close && <TextButton onClick={close} className="mt-5 block mx-auto">Cancel</TextButton>}
        </dialog>
    );
}

export function CopyRow({ label, value, copy }: { label: string; value: string; copy?: string }) {
    return (
        <div className="py-3 flex items-end justify-between gap-4 border-t border-neutral-100 first:border-0">
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">{label}</p>
                <p className="text-lg font-bold break-words">{value}</p>
            </div>
            <TextButton onClick={() => navigator.clipboard?.writeText(copy ?? value)} aria-label={`Copy ${label}`}>Copy</TextButton>
        </div>
    );
}
