"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { HardHat, Ruler, ShieldAlert, Waves } from "lucide-react";

export default function LegacyPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Institutional Hero */}
            <section className="relative pt-40 pb-24 overflow-hidden bg-slate-900 border-b border-white/5">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-bold font-heading text-white mb-8 tracking-tight">
                            Engineering Nature&apos;s <br />
                            <span className="text-primary italic">Wealth.</span>
                        </h1>
                        <p className="text-xl text-white/60 font-light leading-relaxed">
                            For twenty years, we built the infrastructure that connects India’s cities.
                            Now, we are applying that same engineering rigor to reconnect you with the land.
                        </p>
                    </div>
                </div>
                {/* Decorative background element */}
                <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-primary/10 blur-[120px] rounded-full translate-x-1/2" />
            </section>

            {/* The Genesis Story */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary">The Genesis Story</h2>
                            <p className="text-3xl md:text-4xl font-bold font-heading text-slate-900 leading-tight">
                                From Arterial Highways to <br />Self-Sustaining Ecosystems.
                            </p>
                            <div className="space-y-6 text-slate-600 font-light leading-relaxed text-lg">
                                <p>
                                    For over two decades, the name <strong>Sree Infratech</strong> has been etched into the concrete skyline of India’s development.
                                    From constructing arterial highways that power commerce to building industrial facilities that drive the economy, our history is one of structural precision.
                                </p>
                                <p>
                                    In 2024, we identified a critical vulnerability in the agricultural real estate sector. Investors were acquiring land with the dream of a green legacy, only to find their investments eroding due to lack of infrastructure.
                                </p>
                                <p>
                                    Roads washed away in the monsoon. Fences breached by wildlife. Water sources drying up due to poor catchment planning.
                                    <strong>SIRE India Infra Tech</strong> was born to bridge this gap.
                                </p>
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2000&auto=format&fit=crop"
                                alt="Construction Engineering"
                                className="rounded-[2.5rem] shadow-2xl border border-slate-100"
                            />
                            <div className="absolute -bottom-10 -left-10 bg-primary p-12 rounded-[2rem] shadow-xl hidden md:block">
                                <span className="text-5xl font-bold text-white block mb-2">20+</span>
                                <span className="text-white/80 text-xs font-bold uppercase tracking-widest">Years of Infra <br />Excellence</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Engineering Advantage (Pillars) */}
            <section id="advantage" className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">The Advantage</h2>
                        <p className="text-3xl md:text-5xl font-bold font-heading text-slate-900 tracking-tight">The Engineered Estate</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: <Waves className="h-6 w-6" />, title: "Hydro-Engineering", desc: "Scientific water catchment and pressurized irrigation systems." },
                            { icon: <Ruler className="h-6 w-6" />, title: "Precision Surveying", desc: "DGPS and Drone-based contour mapping for optimal planting." },
                            { icon: <ShieldAlert className="h-6 w-6" />, title: "Biosecurity Layer", desc: "Military-grade solar fencing and subterranean wildlife barriers." },
                            { icon: <HardHat className="h-6 w-6" />, title: "Civil Integration", desc: "All-weather internal roads and concrete drainage as standard." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-black transition-colors group">
                                <div className="h-12 w-12 bg-slate-50 flex items-center justify-center rounded-xl text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold mb-3 font-heading">{item.title}</h3>
                                <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
