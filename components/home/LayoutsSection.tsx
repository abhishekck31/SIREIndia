"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FileCheck, Lock, MapPin, Coins } from "lucide-react";
import { useRef } from "react";

export function LayoutsSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Parallax for cards
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [50, -100]);

    const features = [
        { icon: <FileCheck className="w-10 h-10" />, title: "DTCP Approved", desc: "Clear Verified Titles" },
        { icon: <Lock className="w-10 h-10" />, title: "Gated Community", desc: "Secure & Planned" },
        { icon: <MapPin className="w-10 h-10" />, title: "High-Growth", desc: "Strategic Corridors" },
        { icon: <Coins className="w-10 h-10" />, title: "Resale Potential", desc: "Strong Liquidity" },
    ];

    return (
        <section
            id="layouts"
            ref={containerRef}
            className="scroll-mt-28 relative flex items-center py-12 md:py-24 overflow-hidden text-slate-900 mx-4 mb-4 rounded-[2.5rem] min-h-[auto] md:min-h-[90vh]"
        >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    className="absolute inset-0 bg-[url('/assets/images/layout-plan-background.png')] bg-cover bg-center opacity-60"
                    style={{ y: y1 }}
                />
                <div className="absolute inset-0 bg-slate-50/60 backdrop-blur-[1px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">

                    <div className="order-2 lg:order-1 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50"
                        >
                            <img
                                src="/assets/images/layout-plan-background.png"
                                alt="Development Layout Plan"
                                className="w-full h-auto object-cover"
                            />
                            {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                                <div className="flex items-center gap-4 text-white">
                                    <div className="bg-blue-600 p-3 rounded-xl">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-blue-200 uppercase tracking-widest font-bold">Current Focus</p>
                                        <p className="text-xl font-bold">North Bangalore Growth Corridor</p>
                                    </div>
                                </div>
                            </div> */}
                        </motion.div>

                        {/* Floating Detail Card */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute -top-6 -right-6 md:right-10 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] hidden md:block"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-xs font-bold text-slate-400 uppercase">Status</span>
                            </div>
                            <p className="text-slate-900 font-bold text-lg leading-tight">100% Legal Compliance</p>
                        </motion.div>
                    </div>

                    <div className="order-1 lg:order-2 space-y-8 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-7xl font-bold font-heading text-slate-900 mb-4">
                                Planned Today. <br /><span className="text-blue-600">Secured for Tomorrow.</span>
                            </h2>
                            <h3 className="text-xl text-slate-500 font-medium">
                                Legally Approved Land Layouts Designed for Growth & Liquidity
                            </h3>
                        </motion.div>

                        <p className="text-slate-600 text-lg leading-relaxed">
                            Our development layouts are crafted for investors who value clarity, compliance, and future readiness.
                            Each layout is designed with modern infrastructure while retaining the natural character of the land.
                            <br /><br />
                            These layouts offer flexibility—hold, build, or resell with confidence.
                        </p>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100"
                                >
                                    <div className="text-blue-600 shrink-0">
                                        {f.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{f.title}</h4>
                                        <p className="text-xs text-slate-500">{f.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
