"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trees, Sprout, TrendingUp, HandCoins, Info, ShieldCheck, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

type PlotSize = 6000 | 7000 | 8000 | 9000 | 10000;

interface InvestmentData {
    size: PlotSize;
    trees: number;
    composition: string;
    costInLakhs: string;
    projectedReturn: string;
    appreciation: string;
    economics: {
        hostRevenue: string; // Mid-term Casurina
        horticulture: string; // 3rd-8th year
        seedIncome: string; // Post 7 years
        heartwood: string; // 15 years
    };
    roi: {
        timber: string;
        horticulture: string;
        seeds: string;
        heartwood: string;
        totalYield: string;
        customerShare: string;
        landAppreciation: string;
        totalReturns: string;
        annualReturns: string;
    };
}

// Data extracted exactly from the "ROI-RETURN OF INVESTMENT" table image
const INVESTMENT_DATA: Record<PlotSize, InvestmentData> = {
    6000: {
        size: 6000,
        trees: 50,
        composition: "50 Sandalwood + 50 Casurina + 50 Mango/Guava",
        costInLakhs: "20.94",
        projectedReturn: "₹ 1.07 Cr*",
        appreciation: "3 Times",
        economics: {
            hostRevenue: "1,40,000",
            horticulture: "1,80,000",
            seedIncome: "9,00,000",
            heartwood: "52,00,000",
        },
        roi: {
            timber: "1,40,000",
            horticulture: "1,80,000",
            seeds: "9,00,000",
            heartwood: "52,00,000",
            totalYield: "64,20,000",
            customerShare: "44,94,000",
            landAppreciation: "62,82,000",
            totalReturns: "1,07,76,000",
            annualReturns: "13 to 15%",
        },
    },
    7000: {
        size: 7000,
        trees: 58,
        composition: "58 Sandalwood + 58 Casurina + 58 Mango/Guava",
        costInLakhs: "24.43",
        projectedReturn: "₹ 1.25 Cr*",
        appreciation: "3 Times",
        economics: {
            hostRevenue: "1,62,400",
            horticulture: "2,08,800",
            seedIncome: "10,44,000",
            heartwood: "60,32,000",
        },
        roi: {
            timber: "1,62,400",
            horticulture: "2,08,800",
            seeds: "10,44,000",
            heartwood: "60,32,000",
            totalYield: "74,47,200",
            customerShare: "52,13,040",
            landAppreciation: "73,29,000",
            totalReturns: "1,25,42,040",
            annualReturns: "13 to 15%",
        },
    },
    8000: {
        size: 8000,
        trees: 66,
        composition: "66 Sandalwood + 66 Casurina + 66 Mango/Guava",
        costInLakhs: "27.92",
        projectedReturn: "₹ 1.43 Cr*",
        appreciation: "3 Times",
        economics: {
            hostRevenue: "1,84,800",
            horticulture: "2,37,600",
            seedIncome: "11,88,000",
            heartwood: "68,64,000",
        },
        roi: {
            timber: "1,84,800",
            horticulture: "2,37,600",
            seeds: "11,88,000",
            heartwood: "68,64,000",
            totalYield: "84,74,400",
            customerShare: "59,32,080",
            landAppreciation: "83,76,000",
            totalReturns: "1,43,08,040",
            annualReturns: "13 to 15%",
        },
    },
    9000: {
        size: 9000,
        trees: 75,
        composition: "75 Sandalwood + 75 Casurina + 75 Mango/Guava",
        costInLakhs: "31.41",
        projectedReturn: "₹ 1.61 Cr*",
        appreciation: "3 Times",
        economics: {
            hostRevenue: "2,10,000",
            horticulture: "2,70,000",
            seedIncome: "13,50,000",
            heartwood: "78,00,000",
        },
        roi: {
            timber: "2,10,000",
            horticulture: "2,70,000",
            seeds: "13,50,000",
            heartwood: "78,00,000",
            totalYield: "96,30,000",
            customerShare: "67,41,000",
            landAppreciation: "94,23,000",
            totalReturns: "1,61,64,000",
            annualReturns: "13 to 15%",
        },
    },
    10000: {
        size: 10000,
        trees: 83,
        composition: "83 Sandalwood + 83 Casurina + 83 Mango/Guava",
        costInLakhs: "34.90",
        projectedReturn: "₹ 1.79 Cr*",
        appreciation: "3 Times",
        economics: {
            hostRevenue: "2,32,400",
            horticulture: "2,98,800",
            seedIncome: "14,94,000",
            heartwood: "86,32,000",
        },
        roi: {
            timber: "2,32,400",
            horticulture: "2,98,800",
            seeds: "14,94,000",
            heartwood: "86,32,000",
            totalYield: "1,06,57,200",
            customerShare: "74,60,040",
            landAppreciation: "1,04,70,000",
            totalReturns: "1,79,30,040",
            annualReturns: "13 to 15%",
        },
    },
};

const PLOT_SIZES: PlotSize[] = [6000, 7000, 8000, 9000, 10000];

export function InvestmentDetails() {
    const [selectedSize, setSelectedSize] = useState<PlotSize>(6000);
    const data = INVESTMENT_DATA[selectedSize];

    return (
        <section className="py-20 bg-neutral-950 text-stone-100 relative overflow-hidden rounded-[2.5rem] mx-4 mb-4 shadow-2xl">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-900/10 via-stone-950 to-stone-950 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold font-heading text-amber-500 tracking-tight">
                        Investment & Returns
                    </h2>
                    <p className="text-stone-400 max-w-2xl mx-auto text-lg">
                        Transparent economics. High-growth assets. Secured ownership.
                    </p>
                </div>

                {/* 1️⃣ PLOT SIZE SELECTOR */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {PLOT_SIZES.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                                "px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 border",
                                selectedSize === size
                                    ? "bg-amber-600 text-white shadow-[0_0_20px_rgba(217,119,6,0.4)] scale-105 border-amber-500"
                                    : "bg-stone-900 text-stone-400 hover:bg-stone-800 hover:text-white border-stone-800"
                            )}
                        >
                            {size} sq.ft
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
                    {/* LEFT: Plantation & Appreciation */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* 2️⃣ PLANTATION DETAILS */}
                        <motion.div
                            layoutId="plantation-card"
                            className="bg-stone-900/80 backdrop-blur-sm border border-stone-800 p-8 rounded-3xl h-full"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-green-900/30 text-green-500 rounded-xl">
                                    <Trees className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Plantation Details</h3>
                            </div>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center py-3 border-b border-stone-800">
                                    <span className="text-stone-400">Plot Size</span>
                                    <span className="text-2xl font-bold text-amber-500">{data.size} <span className="text-sm font-normal text-stone-500">sq.ft</span></span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-stone-800">
                                    <span className="text-stone-400">Yielding Trees</span>
                                    <span className="text-xl font-bold text-white">{data.trees} <span className="text-sm font-normal text-stone-500">Sandalwood</span></span>
                                </div>
                                <div className="py-3">
                                    <span className="text-stone-400 block mb-3">Tree Composition</span>
                                    <div className="bg-stone-950/50 p-4 rounded-xl border border-stone-800">
                                        <div className="flex items-start gap-3">
                                            <Leaf className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                                            <span className="text-stone-300 text-sm leading-relaxed">{data.composition}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT: Returns Highlight */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* 3️⃣ PROJECTED RETURNS (Based on Image Styling) */}
                        <motion.div
                            layoutId="returns-card"
                            className="bg-stone-900 border border-stone-800 p-12 rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px]"
                        >
                            {/* Gold Icon Circle */}
                            <div className="w-20 h-20 bg-amber-900/20 rounded-full flex items-center justify-center mb-6">
                                <HandCoins className="w-10 h-10 text-amber-500" />
                            </div>

                            <h3 className="text-stone-400 font-serif text-xl tracking-wider mb-4 uppercase">Projected Returns</h3>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={data.roi.totalReturns}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-5xl md:text-7xl font-bold text-amber-500 mb-4 tracking-tight"
                                >
                                    {data.projectedReturn}
                                </motion.div>
                            </AnimatePresence>

                            <p className="text-stone-500 text-lg">At Maturity (15 Yrs)</p>
                        </motion.div>

                        {/* Price & Appreciation Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-stone-900/50 border border-stone-800/50 p-6 rounded-3xl">
                                <div className="text-stone-400 text-xs uppercase tracking-wider mb-2">Pre-launch Price</div>
                                <div className="text-2xl font-bold text-white">₹ 349/- <span className="text-sm font-normal text-stone-500">per sft</span></div>
                                <div className="mt-2 text-amber-500 font-mono text-sm">Total: ~{data.costInLakhs} Lakhs</div>
                            </div>
                            <div className="bg-stone-900/50 border border-stone-800/50 p-6 rounded-3xl">
                                <div className="text-stone-400 text-xs uppercase tracking-wider mb-2">Land Appreciation</div>
                                <div className="text-2xl font-bold text-white">{data.appreciation}</div>
                                <div className="mt-2 text-stone-500 text-xs">*Historical trend (10 Yrs)</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5️⃣ DETAILED ROI TABLE (FULL BREAKDOWN) */}
                <div className="mt-8">
                    <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-800">
                        {/* Header matching the image style: Green Background, White Text */}
                        <div className="bg-[#5c8a3c] p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                            <h3 className="text-2xl md:text-4xl font-bold text-white font-heading uppercase tracking-wide">
                                ROI-Return of Investment
                            </h3>
                            <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                                <span className="text-white text-sm font-medium">Annual Returns: 13% - 15%</span>
                            </div>
                        </div>

                        <div className="bg-stone-900 overflow-x-auto relative">
                            {/* Gradient Overlay for style */}
                            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-[#5c8a3c] via-yellow-400 to-[#5c8a3c]" />

                            <table className="w-full text-left text-sm whitespace-nowrap border-collapse">
                                <thead>
                                    {/* Blue/Green header row from image */}
                                    <tr className="bg-[#4a6fa5]/20 text-stone-200 divide-x divide-stone-700">
                                        <th className="p-4 font-bold min-w-[100px] sticky left-0 bg-stone-900 z-10 border-r border-stone-700">Cost<br /><span className="text-[10px] font-normal opacity-70">(Sq.ft / Lakhs)</span></th>
                                        <th className="p-4 font-normal">Farming Model</th>
                                        <th className="p-4 font-normal text-center">Trees</th>
                                        <th className="p-4 font-normal text-right">Timber Rev.<br /><span className="text-[10px] opacity-70">(15 Yrs)</span></th>
                                        <th className="p-4 font-normal text-right">Horticulture<br /><span className="text-[10px] opacity-70">(Rev)</span></th>
                                        <th className="p-4 font-normal text-right">Seed Rev.</th>
                                        <th className="p-4 font-normal text-right">Heartwood<br /><span className="text-[10px] opacity-70">(Sandalwood)</span></th>
                                        <th className="p-4 font-normal text-right font-bold text-white bg-white/5">Total Yield<br /><span className="text-[10px] font-normal opacity-70">(Crop)</span></th>
                                        <th className="p-4 font-normal text-right text-amber-500">Cust. Share<br /><span className="text-[10px] font-normal opacity-70">(70%)</span></th>
                                        <th className="p-4 font-normal text-right text-blue-400">Land Appr.<br /><span className="text-[10px] font-normal opacity-70">(3x)</span></th>
                                        <th className="p-4 font-bold text-right text-green-400 text-base">Total Returns</th>
                                        <th className="p-4 font-bold text-center text-white">ROI %</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-800 text-stone-300">
                                    {PLOT_SIZES.map((size, index) => {
                                        const row = INVESTMENT_DATA[size];
                                        // Greenish alternating rows similar to image
                                        const isEven = index % 2 === 0;
                                        return (
                                            <tr key={size} className={cn("hover:bg-amber-900/10 transition-colors divide-x divide-stone-800", isEven ? "bg-[#5c8a3c]/10" : "bg-[#5c8a3c]/5")}>
                                                {/* Combined Plot Size & Cost Column as per image label "No of Cost" */}
                                                <td className="p-4 sticky left-0 z-10 border-r border-stone-700 shadow-[2px_0_5px_rgba(0,0,0,0.5)] bg-stone-900">
                                                    <div className="font-bold text-white text-lg">{row.size}</div>
                                                    <div className="text-amber-500 font-mono text-sm">{row.costInLakhs} L</div>
                                                </td>
                                                <td className="p-4 text-xs max-w-[200px] whitespace-normal leading-tight">
                                                    {row.composition}
                                                </td>
                                                <td className="p-4 text-center font-bold text-white">{row.trees}</td>
                                                <td className="p-4 text-right font-mono">{row.economics.hostRevenue}</td>
                                                <td className="p-4 text-right font-mono">{row.economics.horticulture}</td>
                                                <td className="p-4 text-right font-mono">{row.economics.seedIncome}</td>
                                                <td className="p-4 text-right font-mono text-white font-medium">{row.economics.heartwood}</td>
                                                <td className="p-4 text-right font-mono font-bold text-white bg-white/5">{row.roi.totalYield}</td>
                                                <td className="p-4 text-right font-mono font-bold text-amber-500">{row.roi.customerShare}</td>
                                                <td className="p-4 text-right font-mono text-blue-400 font-bold">{row.roi.landAppreciation}</td>
                                                <td className="p-4 text-right font-mono font-bold text-green-400 text-lg">{row.roi.totalReturns}</td>
                                                <td className="p-4 text-center text-xs font-bold text-white">{row.roi.annualReturns}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Swipe Hint */}
                        <div className="md:hidden text-center py-3 text-xs text-stone-500 italic bg-stone-900 border-t border-stone-800">
                            Swipe left to view full details
                        </div>
                    </div>
                </div>

                {/* 8️⃣ DISCLAIMER */}
                <div className="mt-12 text-center">
                    <p className="text-xs text-stone-600 max-w-3xl mx-auto border-t border-stone-900 pt-8">
                        “All figures shown are based on official project documentation and are subject to statutory guidelines.”
                    </p>
                </div>

            </div>
        </section>
    );
}
