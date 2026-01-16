"use client";

import { motion } from "framer-motion";
import { CloudRain, TreePine, BarChart3, Clock } from "lucide-react";

const stats = [
    {
        label: "Sandalwood Market Price",
        value: "₹16,000/kg",
        sub: "Last Auction Avg.",
        icon: <BarChart3 className="h-5 w-5" />
    },
    {
        label: "Rainfall at Estate",
        value: "45mm",
        sub: "Current Week",
        icon: <CloudRain className="h-5 w-5" />
    },
    {
        label: "Trees Planted",
        value: "15,000+",
        sub: "Verified Stock",
        icon: <TreePine className="h-5 w-5" />
    }
];

export function TransparencyEngine() {
    return (
        <section className="bg-slate-900 py-12 border-y border-white/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="flex items-center gap-4 text-white/40">
                        <div className="relative h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            Live Asset Monitoring Active
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 w-full">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-6"
                            >
                                <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10">
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">{stat.label}</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-bold text-white font-heading">{stat.value}</span>
                                        <span className="text-[10px] text-white/30 font-medium">{stat.sub}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
