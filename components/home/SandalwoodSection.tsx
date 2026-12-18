"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { TreeDeciduous, TrendingUp, ShieldCheck, Sprout, CircleCheck } from "lucide-react";
import { useRef } from "react";
import { InvestmentDetails } from "./InvestmentDetails";
import { InvestmentPlanSection } from "./InvestmentPlanSection";
import { CardSchemeSection } from "./CardSchemeSection";

export function SandalwoodSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const features = [
        {
            icon: <TreeDeciduous className="w-8 h-8" />,
            text: "High-value timber with global demand",
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            text: "Inflation-hedged long-term appreciation",
        },
        {
            icon: <ShieldCheck className="w-8 h-8" />,
            text: "End-to-end managed services",
        },
        {
            icon: <Sprout className="w-8 h-8" />,
            text: "Sustainable & eco-conscious investment",
        },
    ];

    return (
        <section
            ref={containerRef}
            className="relative flex items-center py-12 md:py-24 overflow-hidden bg-stone-900 text-stone-100 mx-4 mb-4 rounded-[2.5rem] min-h-[auto] md:min-h-[90vh]"
        >
            {/* Background - Soft wind movement effect could be achieved with a video or animated SVG. 
          For now, using a subtle gradient/image with parallax */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    className="absolute inset-0 bg-[url('/sandalwood.png')] bg-cover bg-center"
                    style={{ y }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">

                    <div className="space-y-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-7xl font-bold font-heading text-amber-500 drop-shadow-md"
                        >
                            Grow Wealth That Ages Like Legacy
                        </motion.h2>

                        <motion.h3
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="text-2xl font-light text-white drop-shadow-md"
                        >
                            Premium Managed Sandalwood Plantations with Assured Care & Legal Ownership
                        </motion.h3>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="prose prose-invert prose-lg text-stone-100"
                        >
                            <p>
                                Sandalwood is not just a tree—it is a rare appreciating natural asset.
                                Our managed sandalwood farmlands are scientifically planned and professionally
                                maintained to deliver long-term, high-value returns while preserving ecological balance.
                            </p>
                            <ul className="space-y-4 mt-6 list-none pl-0">
                                {[
                                    "Government-compliant land titles",
                                    "Scientific spacing & drip irrigation",
                                    "Continuous monitoring & expert supervision",
                                    "Harvest maturity planning (12–15 years)"
                                ].map((item, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.6 + (i * 0.1) }}
                                        className="flex items-center gap-3"
                                    >
                                        <CircleCheck className="h-5 w-5 shrink-0 text-amber-500" aria-hidden /> {item}
                                    </motion.li>
                                ))}
                            </ul>
                            <p className="mt-6 italic text-amber-500/80">
                                This is wealth creation rooted in patience, protection, and permanence.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + (idx * 0.2), type: "spring" }}
                                className="bg-stone-900/80 backdrop-blur-md border border-stone-700/50 p-8 rounded-3xl hover:bg-stone-900 transition-colors group shadow-lg"
                            >
                                <div className="text-amber-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <p className="font-medium text-stone-200">{feature.text}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* Investment & ROI Dashboard, then the plans:
                    1. Investment & Returns + ROI  2. Monthly Income Plan  3. Card Scheme */}
                <div className="mt-16 md:mt-24">
                    <InvestmentDetails />
                    <InvestmentPlanSection />
                    <CardSchemeSection />
                </div>
            </div>
        </section>
    );
}
