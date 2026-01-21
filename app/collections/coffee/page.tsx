"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CloudRain, Coffee, Trees, Home, ShieldCheck } from "lucide-react";

export default function CoffeeEstatePage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1511537632536-b7a4896848a5?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                    alt="Misty Coffee Estate"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent" />

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-2xl">
                        <span className="text-secondary font-bold uppercase tracking-[0.3em] text-[10px] bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20 backdrop-blur-md text-emerald-400">
                            Asset Class: Plantation
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mt-8 mb-6 leading-tight">
                            Wake Up to the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Western Ghats.</span>
                        </h1>
                        <p className="text-xl text-white/80 font-light leading-relaxed mb-10">
                            A recurring revenue stream that you can vacation in. Own a legacy coffee estate in the mist-laden hills of Sakleshpur.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-emerald-600 hover:bg-white hover:text-black text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full transition-all">
                                View Available Estates
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Triple Income Model */}
            <SectionWrapper className="bg-white">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4">The Yield</h2>
                    <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">Triple Income Stream</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Robusta/Arabica Coffee",
                            yield: "Annual Harvest",
                            desc: "Premium grade beans exported to global markets.",
                            icon: <Coffee className="h-8 w-8 text-emerald-600" />
                        },
                        {
                            title: "Black Pepper",
                            yield: "Up to 3kg/plant",
                            desc: "High-value spice intercropped on silver oak trees.",
                            icon: <Trees className="h-8 w-8 text-emerald-600" />
                        },
                        {
                            title: "Silver Oak Timber",
                            yield: "Standard Asset",
                            desc: "Long-term timber value from shade trees.",
                            icon: <Trees className="h-8 w-8 text-emerald-600" />
                        }
                    ].map((item, i) => (
                        <div key={i} className="p-10 bg-emerald-50 rounded-[2.5rem] text-center hover:scale-105 transition-transform border border-emerald-100">
                            <div className="flex justify-center mb-6">{item.icon}</div>
                            <h4 className="text-xl font-bold font-heading text-slate-900 mb-2">{item.title}</h4>
                            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4">{item.yield}</p>
                            <p className="text-slate-500 font-light">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* The Lifestyle */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-400 mb-6">The Experience</h2>
                            <h3 className="text-3xl md:text-5xl font-bold font-heading mb-8">Biophilic Luxury</h3>
                            <p className="text-white/70 font-light text-lg leading-relaxed mb-8">
                                Imagine a villa with floor-to-ceiling glass, dissolving the barrier between you and the rainforest. Watching the monsoon rains sweep across the valley from your private deck.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4">
                                    <CloudRain className="text-emerald-400 h-6 w-6" />
                                    <span className="text-lg">Average Rainfall: 2500mm</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <Home className="text-emerald-400 h-6 w-6" />
                                    <span className="text-lg">Estate Manager Quarters</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10">
                            <img
                                src="https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?q=80&w=2000&auto=format&fit=crop"
                                alt="Misty Cabin"
                                className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Conversion CTA */}
            <SectionWrapper className="bg-white">
                <div className="bg-emerald-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-4xl font-bold font-heading mb-6">Own a Slice of Paradise</h2>
                        <p className="text-white/70 mb-10 text-lg">
                            Limited estates available in the 2024 allocation. Fully managed with buy-back options for the produce.
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-4">
                            <button className="bg-white text-emerald-900 font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform">
                                Download Plantation Guide
                            </button>
                            <button className="border border-white text-white font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white hover:text-emerald-900 transition-colors">
                                Book Estate Visit
                            </button>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
