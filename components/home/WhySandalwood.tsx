"use client";

import { motion } from "framer-motion";
import { Trees, Droplets, Sparkles, Sprout } from "lucide-react";

export const WhySandalwood = () => {
    const benefits = [
        {
            icon: <Trees className="w-6 h-6 text-emerald-600" />,
            title: "India's Heritage Tree",
            description: "Indian Sandalwood (Santalum album L) is the respected State tree of Karnataka."
        },
        {
            icon: <Droplets className="w-6 h-6 text-amber-500" />,
            title: "Liquid Gold",
            description: "Sandalwood oil is globally valued for its superior aroma and rarity."
        },
        {
            icon: <Sparkles className="w-6 h-6 text-purple-600" />,
            title: "Ayurvedic Value",
            description: "Deeply rooted in wellness, medicines, and the perfume industry."
        },
        {
            icon: <Sprout className="w-6 h-6 text-green-600" />,
            title: "Heritage Asset",
            description: "A timeless legacy investment that grows in value over decades."
        }
    ];

    return (
        <section className="py-20 md:py-28 bg-stone-50 overflow-hidden">
            <div className="container mx-auto px-4">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Content Side */}
                    <div className="space-y-10 order-2 lg:order-1">
                        <div className="space-y-4">
                            <span className="text-emerald-700 font-bold tracking-wider uppercase text-sm">Nature's Timeless Asset</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight">
                                Why Invest in <span className="text-amber-700">Sandalwood?</span>
                            </h2>
                            <p className="text-lg text-stone-600 leading-relaxed max-w-lg">
                                Known as "Royal Tree," Sandalwood offers high returns and immense cultural significance. It is not just a tree; it is a secure financial legacy.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                            {benefits.map((benefit, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="flex flex-col gap-3"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-stone-100 flex items-center justify-center">
                                        {benefit.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-stone-900 text-lg mb-1">{benefit.title}</h3>
                                        <p className="text-sm text-stone-600 leading-relaxed">{benefit.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="order-1 lg:order-2 relative">
                        <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                            <img
                                src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200&auto=format&fit=crop"
                                alt="Sandalwood plantation close up"
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>

                            <div className="absolute bottom-8 left-8 right-8 text-white p-6 backdrop-blur-md bg-white/10 rounded-2xl border border-white/20">
                                <p className="font-medium text-lg">"The wood that smells of royalty."</p>
                            </div>
                        </div>

                        {/* Decorative Element */}
                        <div className="absolute -z-10 -bottom-12 -right-12 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-50"></div>
                        <div className="absolute -z-10 -top-12 -left-12 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};
