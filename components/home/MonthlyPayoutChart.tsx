"use client";

import { useMemo, useState } from "react";
import { CalendarRange } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR, formatLakhs } from "@/lib/formatCurrency";
import { DURATION_MONTHS, INVESTMENT_AMOUNTS, getMonthlySchedule } from "@/lib/data/investmentPlans";

/**
 * Month-by-month payout chart for the Monthly Income Investment Plan.
 * Amount pills are styled like the sq.ft selector in InvestmentDetails.
 * Bar chart is plain CSS (bars start from ₹0, so growth is shown to scale).
 */
export function MonthlyPayoutChart() {
    const [amount, setAmount] = useState(INVESTMENT_AMOUNTS[0]);
    const schedule = useMemo(() => getMonthlySchedule(amount), [amount]);

    const first = schedule[0];
    const last = schedule[schedule.length - 1];
    const maxPayout = Math.max(...schedule.map((m) => m.payout));

    return (
        <div className="mt-12 bg-stone-900/80 backdrop-blur-sm border border-stone-800 p-3 md:p-8 rounded-3xl">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-green-900/30 text-green-500 rounded-xl">
                    <CalendarRange className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Month-by-Month Payouts</h3>
            </div>
            <p className="text-stone-400 text-sm mb-6">
                Pick an amount to see every payout over {DURATION_MONTHS} months.
            </p>

            {/* Amount selector (same style as the sq.ft pills) */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8" role="group" aria-label="Investment amount">
                {INVESTMENT_AMOUNTS.map((value) => (
                    <button
                        key={value}
                        type="button"
                        onClick={() => setAmount(value)}
                        aria-pressed={amount === value}
                        className={cn(
                            "px-5 md:px-6 py-2.5 md:py-3 rounded-full text-base md:text-lg font-semibold transition-all duration-300 border",
                            amount === value
                                ? "bg-amber-600 text-white shadow-[0_0_20px_rgba(217,119,6,0.4)] scale-105 border-amber-500"
                                : "bg-stone-900 text-stone-400 hover:bg-stone-800 hover:text-white border-stone-800"
                        )}
                    >
                        ₹{formatLakhs(value)}
                    </button>
                ))}
            </div>

            {/* Bar chart */}
            <figure
                role="img"
                aria-label={`Monthly payout for a ${formatINR(amount)} investment grows from ${formatINR(first.payout)} in month 1 to ${formatINR(last.payout)} in month ${last.month}.`}
            >
                <div className="flex items-end gap-[3px] md:gap-2 h-40 md:h-56 border-b border-stone-700">
                    {schedule.map((m) => (
                        <div
                            key={m.month}
                            className="group flex-1 h-full flex items-end"
                            title={`Month ${m.month}: ${formatINR(m.payout)}`}
                        >
                            <div
                                className="w-full rounded-t-sm md:rounded-t-md bg-gradient-to-t from-[#5c8a3c] to-amber-500 group-hover:to-amber-300 transition-all duration-500"
                                style={{ height: `${(m.payout / maxPayout) * 100}%` }}
                            />
                        </div>
                    ))}
                </div>
                {/* Month numbers under each bar (desktop) */}
                <div className="hidden md:flex gap-2 mt-2" aria-hidden="true">
                    {schedule.map((m) => (
                        <span key={m.month} className="flex-1 text-center text-[10px] text-stone-500 font-mono">
                            {m.month}
                        </span>
                    ))}
                </div>
                <figcaption className="flex justify-between mt-2 text-xs text-stone-400">
                    <span>
                        Month 1 · <span className="text-white font-mono">{formatINR(first.payout)}</span>
                    </span>
                    <span>
                        Month {last.month} · <span className="text-amber-500 font-mono">{formatINR(last.payout)}</span>
                    </span>
                </figcaption>
            </figure>

            {/* Month-by-month table (3 columns, fits mobile without horizontal scroll) */}
            <div className="mt-8 rounded-2xl overflow-hidden border border-stone-800">
                <table className="w-full text-[13px] md:text-sm border-collapse">
                    <caption className="sr-only">
                        Month-by-month payouts for a {formatINR(amount)} investment
                    </caption>
                    <thead>
                        <tr className="bg-[#4a6fa5]/20 text-stone-200 text-xs md:text-sm">
                            <th scope="col" className="px-2 md:px-6 py-3 text-left font-bold">Month</th>
                            <th scope="col" className="px-2 md:px-6 py-3 text-right font-normal">Payout that month</th>
                            <th scope="col" className="px-2 md:px-6 py-3 text-right font-normal text-green-400">Total received so far</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800 text-stone-300">
                        {schedule.map((m, i) => (
                            <tr key={m.month} className={i % 2 === 0 ? "bg-[#5c8a3c]/10" : "bg-[#5c8a3c]/5"}>
                                <th scope="row" className="px-2 md:px-6 py-2 md:py-3 text-left font-bold text-white">
                                    {m.month}
                                </th>
                                <td className="px-2 md:px-6 py-2 md:py-3 text-right font-mono text-white whitespace-nowrap">
                                    {formatINR(m.payout)}
                                </td>
                                <td className="px-2 md:px-6 py-2 md:py-3 text-right font-mono text-green-400 whitespace-nowrap">
                                    {formatINR(m.cumulative)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="bg-white/5 border-t border-stone-700">
                            <th scope="row" colSpan={2} className="px-2 md:px-6 py-3 text-right font-bold text-white">
                                Total in {DURATION_MONTHS} months
                            </th>
                            <td className="px-2 md:px-6 py-3 text-right font-mono font-bold text-green-400 md:text-base whitespace-nowrap">
                                {formatINR(last.cumulative)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
}
