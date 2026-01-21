"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { motion } from "framer-motion";
import { TreePine, ShieldCheck, Microscope, Landmark, LineChart, TrendingUp } from "lucide-react";
import { ROICalculator } from "@/components/tools/ROICalculator";
import { InteractiveMasterPlan } from "@/components/ui/InteractiveMasterPlan";

export default function SandalwoodPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Project Hero */}
            <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1622383529984-60c705096576?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                    alt="Sandalwood Estate"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent" />

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-2xl">
                        <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] bg-primary/10 px-4 py-2 rounded-full border border-primary/20 backdrop-blur-md">
                            Asset Class: Timber
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mt-8 mb-6 leading-tight">
                            The 15-Year <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Legacy.</span>
                        </h1>
                        <p className="text-xl text-white/80 font-light leading-relaxed mb-10">
                            Heartwood fetches <span className="text-white font-bold">₹10,000/kg</span>. Projected potential of <span className="text-white font-bold">₹4 Cr per acre</span> at maturity. Invest in the world's most valuable wood while we heal the soil for you.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-primary hover:bg-white hover:text-black text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full transition-all">
                                Analyze Financials
                            </button>
                            <button className="border border-white/20 hover:border-white text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full backdrop-blur-sm transition-all">
                                Download Legal Guide
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Specifications */}
            <section className="py-12 bg-white border-b border-slate-100">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Location</p>
                            <p className="text-lg font-bold text-slate-900">Gauribidanur</p>
                            <p className="text-xs text-slate-500">75 mins from Airport</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Soil & Water</p>
                            <p className="text-lg font-bold text-slate-900">Red Loam</p>
                            <p className="text-xs text-slate-500">Abundant Borewell</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Plantation</p>
                            <p className="text-lg font-bold text-slate-900">Sandalwood</p>
                            <p className="text-xs text-slate-500">+ Host Plants</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Plot Size</p>
                            <p className="text-lg font-bold text-slate-900">5 Gu / 6000 Sqft</p>
                            <p className="text-xs text-slate-500">Freehold Ownership</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Economics Section */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">Investment Logic</h2>
                        <h3 className="text-3xl md:text-5xl font-bold font-heading mb-8 tracking-tight">How This Farm Makes Money</h3>
                        <div className="space-y-8 text-slate-600 font-light leading-relaxed">
                            <div className="flex gap-4">
                                <div className="h-10 w-10 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-1">1. Land Appreciation</h4>
                                    <p className="text-sm">Driven by the rapid expansion of the Bangalore-Gauribidanur industrial corridor. Historic growth of 12-15% CAGR.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="h-10 w-10 shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                    <LineChart className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-1">2. Operational Yield</h4>
                                    <p className="text-sm">Revenue from short-term intercrops and host plants, offsetting annual maintenance costs.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Landmark className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-1">3. Timber Wealth</h4>
                                    <p className="text-sm">The "Red Gold" harvest. 15-year maturity cycle with expected yields of 15-20kg heartwood per tree.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative p-2 bg-slate-100 rounded-[2.5rem] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2000&auto=format&fit=crop"
                            alt="Sandalwood Growth"
                            className="rounded-[2.2rem]"
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* The Science Layer */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-3xl mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">The Science Layer</h2>
                        <h3 className="text-3xl md:text-5xl font-bold font-heading mb-8 tracking-tight">Host Plant Agronomy</h3>
                        <p className="text-white/60 font-light text-xl leading-relaxed">
                            Sandalwood is a hemiparasite. It cannot thrive alone. At SIRE, we cultivate a complex 3-tier biological support system to maximize heartwood formation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Primary Host", plant: "Alternanthera", purpose: "Nutrient transfer for initial seedling phase." },
                            { title: "Intermediate Host", plant: "Casuarina", purpose: "Nitrogen fixation and root support." },
                            { title: "Long-Term Host", plant: "Melia Dubia", purpose: "Sustainable shade and structural integrity." }
                        ].map((host, i) => (
                            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <Microscope className="h-8 w-8 text-primary mb-6" />
                                <h4 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-2">{host.title}</h4>
                                <h5 className="text-xl font-bold font-heading mb-4">{host.plant}</h5>
                                <p className="text-white/40 font-light text-sm">{host.purpose}</p>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Visual texture */}
                <div className="absolute top-0 right-0 h-full w-1/4 bg-primary/5 blur-[100px]" />
            </section>

            {/* Infrastructure Specification */}
            <SectionWrapper className="bg-white">
                <div className="text-center mb-20">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Project Alpha</h2>
                    <h3 className="text-3xl md:text-5xl font-bold font-heading tracking-tight">The Managed Specification</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {[
                        { icon: <ShieldCheck />, title: "3-Tier Biosecurity", desc: "8-foot solar fencing, perimeter trenching, and 24/7 AI-monitored surveillance." },
                        { icon: <TreePine />, title: "Precision Osmosis", desc: "Digital drip irrigation system ensuring zero root-rot and optimal hydration." },
                        { icon: <LineChart />, title: "Transparency Dashboard", desc: "Live feed of girth, height, and soil health metrics for your specific plot." }
                    ].map((spec, i) => (
                        <div key={i} className="flex flex-col items-center text-center">
                            <div className="h-16 w-16 bg-slate-50 flex items-center justify-center rounded-2xl text-primary mb-6 border border-slate-100">
                                {spec.icon}
                            </div>
                            <h4 className="text-xl font-bold mb-3 font-heading">{spec.title}</h4>
                            <p className="text-slate-500 font-light leading-relaxed">{spec.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <InteractiveMasterPlan />

            <ROICalculator />

            <div className="py-24 bg-slate-900 relative overflow-hidden text-center">
                <div className="container mx-auto px-6 relative z-10">
                    <h4 className="text-white text-3xl font-bold font-heading mb-4">The 50:50 Harvest Model</h4>
                    <p className="text-white/60 max-w-2xl mx-auto font-light mb-10">
                        Transparent ownership. We manage, secure, and grow your trees. At harvest, we share the net proceeds transparently. 100% land ownership remains with you.
                    </p>
                    <button className="bg-primary text-white font-bold uppercase tracking-[.2em] text-[10px] px-12 py-5 rounded-full hover:scale-105 transition-transform">
                        Schedule Site Visit
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
