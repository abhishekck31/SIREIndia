"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { PRIMARY_PHONE, whatsappLink } from "@/lib/data/offices";

export const InvestorCTA = () => {
    return (
        <section className="mx-4 mb-4">
            {/* 
        Container Design:
        - Full-width relative to the wrapper (mx-4)
        - Premium earthy/dark gradient: "from-stone-900 to-stone-800"
        - Rounded corners: "rounded-[2.5rem]"
        - Generous padding: "py-20 px-6 md:px-12 md:py-28"
      */}
            <div className="bg-gradient-to-br from-[#1c1917] to-[#292524] rounded-[2.5rem] shadow-xl overflow-hidden relative py-20 px-6 md:px-12 md:py-28">

                {/* Abstract Background Elements (optional for premium feel) */}
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <svg width="200" height="200" viewBox="0 0 100 100" className="text-white fill-current">
                        <circle cx="50" cy="50" r="40" />
                    </svg>
                </div>

                <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">

                    {/* Content Side */}
                    <div className="flex-1 text-left space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                                Invest With Confidence
                            </h2>
                            <p className="text-lg md:text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
                                Explore secure and high-potential investment opportunities in managed farmlands and curated land developments.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="space-y-4"
                        >
                            <ul className="space-y-3 text-stone-400">
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Long-term asset growth
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Professionally managed farmlands
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Transparent ownership & returns
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Ideal for serious investors seeking sustainable wealth
                                </li>
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="pt-4"
                        >
                            <div className="flex items-center gap-3 text-white/80">
                                <div className="bg-green-500/10 p-2 rounded-full text-green-500">
                                    <MessageCircle className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold">Direct Line</p>
                                    <a href={PRIMARY_PHONE.href} className="text-lg font-mono tracking-wide hover:text-white transition-colors">
                                        {PRIMARY_PHONE.display}
                                    </a>
                                </div>
                            </div>
                            <p className="text-stone-500 text-sm mt-2 max-w-sm">
                                Connect directly with our investment team on WhatsApp for detailed insights, site visits, and proposals.
                            </p>
                        </motion.div>
                    </div>

                    {/* CTA Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="flex-shrink-0"
                    >
                        <a
                            href={whatsappLink("Hi, I'm interested in investment opportunities with SIRE.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center gap-3 bg-white text-stone-900 overflow-hidden rounded-full px-8 py-5 md:px-10 md:py-6 text-base font-bold tracking-wide shadow-2xl transition-all hover:scale-105 hover:bg-emerald-50"
                        >
                            <span>Talk to Our Investment Team</span>
                            <span className="bg-emerald-500 text-white rounded-full p-1 group-hover:rotate-45 transition-transform duration-300">
                                <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
