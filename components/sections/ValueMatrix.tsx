"use client";

import { motion } from "framer-motion";
import { HardHat, ShieldCheck, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const pillars = [
    {
        title: "Structural Integrity",
        description: "Most farmlands fail due to poor access and water management. We build WBM roads, concrete drainage, and hydro-engineered reservoirs before we plant a single sapling.",
        icon: <HardHat className="h-8 w-8" />,
        accent: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        title: "Biological Security",
        description: "Your asset is protected by three-tier security: Solar perimeter fencing, trenching, and 24/7 surveillance with IoT monitoring.",
        icon: <ShieldCheck className="h-8 w-8" />,
        accent: "text-orange-600",
        bg: "bg-orange-50"
    },
    {
        title: "Wealth Engineering",
        description: "We don't just plant trees; we design agro-forestry systems. Sandalwood, Coffee, and Teak are intercropped for maximum yield per square foot.",
        icon: <TrendingUp className="h-8 w-8" />,
        accent: "text-emerald-600",
        bg: "bg-emerald-50"
    }
];

export function ValueMatrix() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Engineering Nature</h2>
                    <p className="text-3xl md:text-5xl font-bold font-heading text-slate-900 tracking-tight">
                        The SIRE Value Matrix
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group"
                        >
                            <div className={cn(
                                "h-16 w-16 flex items-center justify-center rounded-2xl mb-8 transition-transform duration-500 group-hover:scale-110",
                                pillar.bg,
                                pillar.accent
                            )}>
                                {pillar.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4 font-heading">{pillar.title}</h3>
                            <p className="text-slate-600 leading-relaxed font-light">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
