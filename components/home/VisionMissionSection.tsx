"use client";

import { motion } from "framer-motion";
import {
    Sprout,
    ShieldCheck,
    LineChart,
    Leaf,
    Tractor,
    Users
} from "lucide-react";

export function VisionMissionSection() {
    const whySirePoints = [
        { icon: <Sprout className="w-6 h-6 text-green-600" />, text: "Scientific Agro-forestry" },
        { icon: <LineChart className="w-6 h-6 text-blue-600" />, text: "High-Yield Asset Classes" },
        { icon: <ShieldCheck className="w-6 h-6 text-amber-600" />, text: "Secure Land Ownership" },
        { icon: <Tractor className="w-6 h-6 text-orange-600" />, text: "End-to-End Management" },
        { icon: <Leaf className="w-6 h-6 text-emerald-600" />, text: "Sustainable Eco-Habitats" },
        { icon: <Users className="w-6 h-6 text-purple-600" />, text: "Community & Transparency" },
    ];

    return (
        <section className="py-16 md:py-24 bg-stone-50 text-stone-900 mx-4 mb-4 rounded-[2.5rem] shadow-sm overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto mb-16 md:mb-24"
                >
                    <span className="text-amber-600 font-bold tracking-widest uppercase text-sm block mb-4">Our Core Philosophy</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-stone-900 leading-tight">
                        Bridging Urban Capital with <br /><span className="text-green-700">Nature's Wealth.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-stone-600 font-light leading-relaxed">
                        We don't just sell land; we cultivate legacy. Our mission is to transform barren lands into thriving biological assets that secure your future and the planet's health.
                    </p>
                </motion.div>

                {/* Vision & Mission Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-20 md:mb-32">
                    {/* Vision */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        <h3 className="text-3xl font-bold tracking-wide text-stone-900 flex items-center gap-3">
                            <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
                            Vision
                        </h3>
                        <p className="text-lg text-stone-700 leading-relaxed font-normal bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                            To serve as the most trusted platform for <strong className="text-stone-900">Green Wealth Creation</strong>, where every investment contributes to reforestation, soil health, and financial freedom for generations.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="space-y-6"
                    >
                        <h3 className="text-3xl font-bold tracking-wide text-stone-900 flex items-center gap-3">
                            <span className="w-2 h-8 bg-green-600 rounded-full"></span>
                            Mission
                        </h3>
                        <p className="text-lg text-stone-700 leading-relaxed font-normal bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
                            To simplify agricultural ownership through <strong className="text-stone-900">Precision Farming</strong> and transparent management, making high-quality managed farmland accessible, secure, and profitable for every investor.
                        </p>
                    </motion.div>
                </div>

                {/* Why SIRE India Infra Tech Section */}
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold mb-4 text-stone-900">
                            Why Choose SIRE?
                        </h3>
                        <p className="text-stone-500">The SIRE Advantage in Managed Farmlands</p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                        {whySirePoints.map((point, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index, duration: 0.6 }}
                                className="flex flex-col items-center text-center gap-4 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-stone-100"
                            >
                                <div className="bg-stone-50 p-4 rounded-2xl text-stone-800 shadow-inner">
                                    {point.icon}
                                </div>
                                <span className="font-bold text-lg text-stone-800">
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
                        className="mt-20 md:mt-24 text-center max-w-5xl mx-auto bg-stone-900 text-stone-50 p-10 md:p-16 rounded-[3rem] relative overflow-hidden"
                    >
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                        <div className="relative z-10 space-y-8">
                            <h4 className="text-2xl md:text-3xl font-bold leading-tight">
                                From <span className="text-amber-400">Soil</span> to <span className="text-green-400">Sale</span>.
                            </h4>
                            <p className="text-lg md:text-xl text-stone-300 font-light max-w-3xl mx-auto leading-relaxed">
                                We handle everything: Land acquisition, legal diligence, soil testing, plantation, maintenance, and harvest marketing. You simply own the asset and enjoy the returns.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
