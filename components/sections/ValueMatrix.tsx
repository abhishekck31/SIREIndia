"use client";

import { motion } from "framer-motion";
import { FileCheck, Tractor, TrendingUp, Leaf, Gem } from "lucide-react";
import { cn } from "@/lib/utils";
import { BorderTrail } from "@/components/ui/border-trail";

const pillars = [
    {
        title: "Simple Ownership",
        description: "Clear agricultural titles, verified land records, and transparent sale deeds. We simplify the complexities of land ownership.",
        icon: <FileCheck className="h-8 w-8" />,
        accent: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        title: "Professionally Managed",
        description: "End-to-end management: soil prep, irrigation, plantation, maintenance & security. You own the land, we do the work.",
        icon: <Tractor className="h-8 w-8" />,
        accent: "text-orange-600",
        bg: "bg-orange-50"
    },
    {
        title: "Triple-Layer Returns",
        description: "Maximize value with Land Appreciation, Annual Crop Income, and Long-Term Timber Value.",
        icon: <TrendingUp className="h-8 w-8" />,
        accent: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        title: "Ecological & Sustainable",
        description: "Permaculture principles, rainwater harvesting, and biodiversity-first planning for a self-sustaining ecosystem.",
        icon: <Leaf className="h-8 w-8" />,
        accent: "text-green-600",
        bg: "bg-green-50"
    },
    {
        title: "Legacy Asset",
        description: "A living asset that grows in value and utility, perfect for passing down to the next generation.",
        icon: <Gem className="h-8 w-8" />,
        accent: "text-purple-600",
        bg: "bg-purple-50"
    }
];

export function ValueMatrix() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Why SIRE India</h2>
                    <p className="text-3xl md:text-5xl font-bold font-heading text-slate-900 tracking-tight">
                        The Managed Advantage
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative overflow-hidden p-6 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group"
                        >
                            <BorderTrail
                                className={cn("stroke-primary/50", pillar.accent.replace("text-", "stroke-"))}
                                size={30}
                                rx="24"
                                strokeWidth={2}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: index * 0.8 }}
                            />

                            <div className={cn(
                                "h-14 w-14 flex items-center justify-center rounded-2xl mb-6 transition-transform duration-500 group-hover:scale-110 relative z-10",
                                pillar.bg,
                                pillar.accent
                            )}>
                                {pillar.icon}
                            </div>
                            <h3 className="relative z-10 text-lg font-bold text-slate-900 mb-3 font-heading">{pillar.title}</h3>
                            <p className="relative z-10 text-sm text-slate-600 leading-relaxed font-light">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
