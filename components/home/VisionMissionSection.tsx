"use client";

import { motion } from "framer-motion";
import {
    MapPin,
    RefreshCcw,
    ShieldCheck,
    FileText,
    Layers,
    Heart
} from "lucide-react";

export function VisionMissionSection() {
    const whySirePoints = [
        { icon: <MapPin className="w-6 h-6" />, text: "Strategic presence" },
        { icon: <RefreshCcw className="w-6 h-6" />, text: "360° degree solutions" },
        { icon: <ShieldCheck className="w-6 h-6" />, text: "Trust advocacy" },
        { icon: <FileText className="w-6 h-6" />, text: "Workflow transparency" },
        { icon: <Layers className="w-6 h-6" />, text: "Strong inventory bandwidth" },
        { icon: <Heart className="w-6 h-6" />, text: "Customer delight" },
    ];

    return (
        <section className="py-16 md:py-24 bg-slate-50 text-slate-900 mx-4 mb-4 rounded-[2.5rem] shadow-sm overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        Our Vision & Mission
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 font-light">
                        Driven by transparency, innovation, and accountability in real estate services.
                    </p>
                </motion.div>

                {/* Vision & Mission Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-20 md:mb-32">
                    {/* Vision */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold tracking-wide uppercase border-l-4 border-slate-900 pl-4">
                            Vision
                        </h3>
                        <p className="text-lg text-slate-700 leading-relaxed font-normal">
                            To provide innovative solutions in tandem with the changing real estate services
                            and to lead in property marketing with an exemplified level of transparency and accountability.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold tracking-wide uppercase border-l-4 border-slate-900 pl-4">
                            Mission
                        </h3>
                        <p className="text-lg text-slate-700 leading-relaxed font-normal">
                            To modernize the experience of buying, selling, and investing in properties by
                            cultivating a spirit of collaboration, innovation, and integrity that goes beyond the set benchmark.
                        </p>
                    </motion.div>
                </div>

                {/* Why SIRE India Infra Tech Section */}
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">
                            Why SIRE India Infra Tech?
                        </h3>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                        {whySirePoints.map((point, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index, duration: 0.6 }}
                                className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100"
                            >
                                <div className="bg-slate-100 p-3 rounded-full text-slate-800">
                                    {point.icon}
                                </div>
                                <span className="font-semibold text-lg text-slate-800">
                                    {point.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Closing Capability Statement */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-16 md:mt-24 text-center max-w-4xl mx-auto bg-slate-900 text-slate-50 p-8 md:p-12 rounded-3xl"
                    >
                        <p className="text-xl md:text-2xl font-medium leading-relaxed mb-6">
                            End-to-end real estate services offering a one-stop solution for Primary, Secondary, and Capital Markets.
                        </p>
                        <p className="text-lg md:text-xl text-slate-300 font-light">
                            Focused solutions for post-sales challenges, along with individual and institutional asset and portfolio management.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
