"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Coffee, Home, Mountain, Briefcase, Leaf } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export function CoffeeSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

    const features = [
        {
            icon: <Coffee className="w-6 h-6" />,
            title: "Premium Arabica & Robusta",
        },
        {
            icon: <Home className="w-6 h-6" />,
            title: "Optional Farmhouse",
        },
        {
            icon: <Mountain className="w-6 h-6" />,
            title: "Scenic Locations",
        },
        {
            icon: <Briefcase className="w-6 h-6" />,
            title: "Hassle-free Management",
        },
    ];

    return (
        <section
            ref={containerRef}
            className="relative flex items-center py-12 md:py-24 overflow-hidden bg-emerald-950 text-emerald-50 mx-4 mb-4 rounded-[2.5rem] min-h-[auto] md:min-h-[90vh]"
        >
            {/* Background - Ken Burns effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.div
                    className="absolute inset-0 bg-[url('/coffeeEstate.png')] bg-cover bg-center"
                    style={{ scale }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/80 to-transparent" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                    {/* Left Column: Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <h2 className="text-4xl md:text-7xl font-bold font-heading text-white mb-6">
                                Where Lifestyle Meets <br />
                                <span className="text-emerald-400">Land-Backed Returns</span>
                            </h2>
                            <h3 className="text-2xl text-emerald-200 mb-8 font-light">
                                Own a Professionally Managed Coffee Estate in Nature’s Finest Regions
                            </h3>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="space-y-6 text-lg text-emerald-100/80 leading-relaxed"
                        >
                            <p>
                                Nestled in the serene highlands, our coffee estates offer a rare blend of income generation and lifestyle ownership.
                                These estates are developed in regions known for fertile soil, ideal climate, and rich biodiversity.
                            </p>

                            <div className="bg-emerald-900/40 backdrop-blur-md p-8 rounded-3xl border border-emerald-800/50 my-8">
                                <p className="font-medium text-white mb-4">Your coffee estate is:</p>
                                <ul className="space-y-3">
                                    {["Professionally cultivated and harvested",
                                        "Maintained year-round by local experts",
                                        "Positioned for both annual yield and land appreciation"].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <motion.div
                                                    animate={{ rotate: [0, 5, -5, 0] }}
                                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                                    className="text-emerald-400"
                                                >
                                                    <Leaf className="h-5 w-5" aria-hidden />
                                                </motion.div>
                                                {item}
                                            </li>
                                        ))}
                                </ul>
                            </div>

                            <p className="italic">
                                Whether you see it as an income source or a weekend escape, this is land that works for you.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + (i * 0.1) }}
                                    className="bg-emerald-900/60 p-4 rounded-xl text-center backdrop-blur-sm border border-emerald-800 hover:bg-emerald-800/60 transition-colors"
                                >
                                    <div className="mx-auto w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center mb-3 text-emerald-300">
                                        {f.icon}
                                    </div>
                                    <p className="text-sm font-medium">{f.title}</p>
                                </motion.div>
                            ))}
                        </div>

                        <Link
                            href="/collections/coffee"
                            className="inline-block mt-12 bg-white text-emerald-900 px-8 py-4 rounded-full font-bold tracking-widest uppercase hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-all"
                        >
                            Explore Estates
                        </Link>
                    </div>

                    {/* Right Column: Image */}
                    <motion.div
                        className="relative hidden lg:block"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="rounded-[3rem] overflow-hidden border-4 border-emerald-500/20 shadow-2xl h-[600px] w-full relative">
                            <img
                                src="/coffeeBeans.png"
                                alt="Premium Coffee Beans"
                                className="w-full h-[120%] object-cover object-top"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

        </section>
    );
}
