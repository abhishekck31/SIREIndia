"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionTransitionCTA() {
    return (
        <section className="py-16 md:py-24 bg-white mx-4 mb-4 rounded-[2.5rem] shadow-sm">
            <div className="container mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold font-heading text-stone-800 mb-12"
                >
                    Choose the Land That Grows With You
                </motion.h2>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    {[
                        { label: "Explore Sandalwood Farms", href: "/collections/sandalwood", color: "bg-stone-800 text-white hover:bg-stone-700" },
                        { label: "View Coffee Estates", href: "/collections/coffee", color: "bg-emerald-800 text-white hover:bg-emerald-700" },
                        { label: "Browse Development Layouts", href: "/collections/layouts", color: "bg-blue-700 text-white hover:bg-blue-600" }
                    ].map((btn, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link
                                href={btn.href}
                                className={`${btn.color} px-8 py-5 rounded-full font-medium tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 group w-full md:w-auto`}
                            >
                                {btn.label}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
