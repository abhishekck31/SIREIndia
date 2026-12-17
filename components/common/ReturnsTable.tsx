import type { ReactNode } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Shared plan table, styled to match the "ROI – Return of Investment" table in
 * components/home/InvestmentDetails.tsx (green header card, dark table, sticky first
 * column, horizontal swipe on mobile). That table is left untouched; the classes here
 * are copied from it so both look the same.
 */

export interface ReturnsTableColumn<T> {
    key: string;
    header: ReactNode;
    subHeader?: ReactNode;
    align?: "left" | "center" | "right";
    headerClassName?: string;
    render: (row: T) => ReactNode;
}

interface ReturnsTableProps<T> {
    title: string;
    badge: string;
    columns: ReturnsTableColumn<T>[];
    rows: T[];
    getRowKey: (row: T) => string | number;
}

const alignClass = { left: "text-left", center: "text-center", right: "text-right" } as const;

/** White main value with an orange sub-value, as in the ROI table's "Cost" column. */
export function AmountCell({ value, sub }: { value: ReactNode; sub?: ReactNode }) {
    return (
        <>
            <div className="font-bold text-white text-lg">{value}</div>
            {sub && <div className="text-amber-500 font-mono text-sm">{sub}</div>}
        </>
    );
}

export function ReturnsTable<T>({ title, badge, columns, rows, getRowKey }: ReturnsTableProps<T>) {
    const [first, ...rest] = columns;

    return (
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-800">
            {/* Green header card */}
            <div className="bg-[#5c8a3c] p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl md:text-4xl font-bold text-white font-heading uppercase tracking-wide text-center md:text-left">
                    {title}
                </h1>
                <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm shrink-0">
                    <span className="text-white text-sm font-medium whitespace-nowrap">{badge}</span>
                </div>
            </div>

            <div className="bg-stone-900 overflow-x-auto relative">
                <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-[#5c8a3c] via-yellow-400 to-[#5c8a3c]" />

                <table className="w-full text-left text-sm whitespace-nowrap border-collapse">
                    <thead>
                        <tr className="bg-[#4a6fa5]/20 text-stone-200 divide-x divide-stone-700">
                            <th
                                scope="col"
                                className={cn(
                                    "p-4 font-bold min-w-[100px] sticky left-0 bg-stone-900 z-10 border-r border-stone-700",
                                    first.headerClassName
                                )}
                            >
                                {first.header}
                                {first.subHeader && (
                                    <>
                                        <br />
                                        <span className="text-[10px] font-normal opacity-70">{first.subHeader}</span>
                                    </>
                                )}
                            </th>
                            {rest.map((col) => (
                                <th
                                    key={col.key}
                                    scope="col"
                                    className={cn("p-4 font-normal", alignClass[col.align ?? "right"], col.headerClassName)}
                                >
                                    {col.header}
                                    {col.subHeader && (
                                        <>
                                            <br />
                                            <span className="text-[10px] font-normal opacity-70">{col.subHeader}</span>
                                        </>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800 text-stone-300">
                        {rows.map((row, index) => (
                            <tr
                                key={getRowKey(row)}
                                className={cn(
                                    "hover:bg-amber-900/10 transition-colors divide-x divide-stone-800",
                                    index % 2 === 0 ? "bg-[#5c8a3c]/10" : "bg-[#5c8a3c]/5"
                                )}
                            >
                                <th
                                    scope="row"
                                    className="p-4 sticky left-0 z-10 border-r border-stone-700 shadow-[2px_0_5px_rgba(0,0,0,0.5)] bg-stone-900 text-left font-normal"
                                >
                                    {first.render(row)}
                                </th>
                                {rest.map((col) => (
                                    <td key={col.key} className={cn("p-4 font-mono", alignClass[col.align ?? "right"])}>
                                        {col.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile swipe hint */}
            <div className="md:hidden text-center py-3 text-xs text-stone-500 italic bg-stone-900 border-t border-stone-800">
                Swipe left to view full details
            </div>
        </div>
    );
}

const WHATSAPP_NUMBER = "918880839766";

/** Dark section wrapper + enquiry buttons + disclaimer shared by the plan pages. */
export function PlanPageSection({
    intro,
    enquiryMessage,
    children,
}: {
    intro: ReactNode;
    enquiryMessage: string;
    children: ReactNode;
}) {
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryMessage)}`;

    return (
        <section className="mt-28 md:mt-32 py-12 md:py-20 bg-neutral-950 text-stone-100 relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] mx-2 md:mx-4 mb-4 shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-900/10 via-stone-950 to-stone-950 pointer-events-none" />

            <div className="container mx-auto px-3 md:px-6 relative z-10 max-w-5xl">
                {children}

                <p className="mt-8 text-center text-stone-400 max-w-2xl mx-auto text-sm md:text-base">{intro}</p>

                {/* Enquiry */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/contact"
                        className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(217,119,6,0.4)] transition-colors"
                    >
                        Contact us / Enquire now
                    </Link>
                    <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-stone-700 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                        <MessageCircle className="h-4 w-4" /> WhatsApp us
                    </a>
                </div>

                {/* Disclaimer (same as the ROI section, plus T&C line) */}
                <div className="mt-12 text-center">
                    <p className="text-xs text-stone-600 max-w-3xl mx-auto border-t border-stone-900 pt-8">
                        “All figures shown are based on official project documentation and are subject to statutory guidelines.”
                        <br />
                        Returns and bonus are subject to the terms and conditions of SIRE India.
                    </p>
                </div>
            </div>
        </section>
    );
}
