"use client";

import { motion } from "framer-motion";
import { Clock, Leaf, Coins, Landmark } from "lucide-react";

export const ReturnsTimeline = () => {
    const steps = [
        {
            year: "Years 3-8",
            title: "Horticulture Income",
            description: "Mango, Guava & companion crops generate yearly income starting from the 3rd year.",
            color: "bg-orange-50",
            icon: <Leaf className="w-8 h-8 text-orange-600" />,
            borderColor: "border-orange-200"
        },
        {
            year: "Year 7+",
            title: "Seed Revenue",
            description: "Sandalwood seeds provide annual recurring income till the final harvest.",
            color: "bg-blue-50",
            icon: <Coins className="w-8 h-8 text-blue-600" />,
            borderColor: "border-blue-200"
        },
        {
            year: "Years 13-15",
            title: "Mid-Term Revenue",
            description: "Casuarina host plants are harvested, providing significant mid-term returns.",
            color: "bg-emerald-50",
            icon: <Clock className="w-8 h-8 text-emerald-600" />,
            borderColor: "border-emerald-200"
        },
        {
            year: "Year 15",
            title: "Heartwood Harvest",
            description: "The grand finale. Government-regulated high-value heartwood harvest.",
            color: "bg-amber-50",
            icon: <Landmark className="w-8 h-8 text-amber-700" />,
            borderColor: "border-amber-200"
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-emerald-700 font-bold tracking-wider uppercase text-sm block mb-3">Investment Roadmap</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-6">How Returns Are Generated</h2>
                    <p className="text-stone-500 text-lg">
                        A strategic multi-stage revenue model designed to ensure cash flow during the growth period and massive returns at maturity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className={`relative p-8 rounded-3xl border ${step.borderColor} ${step.color} hover:shadow-xl transition-shadow duration-300`}
                        >
                            <div className="absolute top-8 right-8 text-4xl font-black text-black/5 select-none">
                                0{idx + 1}
                            </div>

                            <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm">
                                {step.icon}
                            </div>

                            <div className="space-y-3">
                                <span className="inline-block px-3 py-1 bg-white/60 rounded-lg text-xs font-bold uppercase tracking-wider text-stone-800 border border-black/5">
                                    {step.year}
                                </span>
                                <h3 className="text-xl font-bold text-stone-900">{step.title}</h3>
                                <p className="text-stone-600 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};
