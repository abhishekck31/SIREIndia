"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CloudRain, Coffee, Trees, Home, ShieldCheck } from "lucide-react";
import { BorderTrail } from "@/components/ui/border-trail";
import { ParallaxScroll } from "@/components/ui/parallax-scroll";
import { ConnectivityMap } from "@/components/ui/map";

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
            <SectionWrapper variant="light" rounded="both" className="my-10 shadow-sm" overlap={false}>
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
                        <div key={i} className="relative overflow-hidden p-10 bg-emerald-50 rounded-[2.5rem] text-center hover:scale-105 transition-transform border border-emerald-100 shadow-sm">
                            <BorderTrail
                                className="stroke-emerald-600/40"
                                size={25}
                                rx="40"
                                transition={{ duration: 8, delay: i * 1, repeat: Infinity, ease: "linear" }}
                            />
                            <div className="relative z-10 flex justify-center mb-6">{item.icon}</div>
                            <h4 className="relative z-10 text-xl font-bold font-heading text-slate-900 mb-2">{item.title}</h4>
                            <p className="relative z-10 text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4">{item.yield}</p>
                            <p className="relative z-10 text-slate-500 font-light">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* The Lifestyle */}
            <SectionWrapper variant="dark" rounded="top" overlap={true} className="pb-32 min-h-[900px] flex items-center bg-slate-900">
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
                    <div className="relative h-[500px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?q=80&w=2000&auto=format&fit=crop"
                            alt="Misty Cabin"
                            className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-[2s]"
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Estate Gallery */}
            <SectionWrapper variant="light" rounded="both" className="py-20 my-10" overlap={false}>
                <div className="text-center mb-10">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4">Gallery</h2>
                    <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">The Estate Experience</h3>
                </div>
                <ParallaxScroll
                    images={[
                        "https://images.unsplash.com/photo-1524350876685-274059332603?q=80&w=2600",
                        "https://images.unsplash.com/photo-1511537632536-b7a4896848a5?q=80&w=2600",
                        "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2600",
                        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2600",
                        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2600",
                        "https://images.unsplash.com/photo-1611162458324-a22863a725e2?q=80&w=2600",
                        "https://images.unsplash.com/photo-1521483451569-e33803c0330c?q=80&w=2600",
                        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2600",
                        "https://images.unsplash.com/photo-1463123081255-97c38c47b081?q=80&w=2600",
                    ]}
                    className="h-[50rem] w-full"
                />
            </SectionWrapper>

            <SectionWrapper variant="light" overlap={false} className="py-20 bg-emerald-50/50">
                <div className="max-w-4xl mx-auto text-center mb-10">
                    <h3 className="text-3xl font-bold font-heading text-emerald-900">The Western Ghats Corridor</h3>
                    <p className="text-slate-600">High-altitude plantations connected to key export hubs.</p>
                </div>
                <div className="h-[30rem] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-lg bg-emerald-900/5">
                    {/* Pass dark mode compatible colors/theme or just force map to look good on light bg */}
                    {/* The Map component defaults to slate-950 bg. We might want to allow className override on Map wrapper. Map component has strict bg-slate-950. 
                         I will instruct Map transparency or override in future, but for now, a dark map card looks cool on a light page. 
                         It acts as a "Satellite View" dashboard.
                     */}
                    <ConnectivityMap
                        dots={[
                            { start: { lat: 13.3153, lng: 75.7754 }, end: { lat: 12.9141, lng: 74.8560 } }, // Chikmagalur -> Mangalore
                            { start: { lat: 12.4244, lng: 75.7382 }, end: { lat: 12.9141, lng: 74.8560 } }, // Coorg -> Mangalore
                            { start: { lat: 12.9792, lng: 75.7880 }, end: { lat: 13.0072, lng: 76.0960 } }, // Sakleshpur -> Hassan
                        ]}
                        lineColor="#34d399"
                    />
                </div>
            </SectionWrapper>

            {/* Conversion CTA */}
            <SectionWrapper variant="default" overlap={true} className="-mt-20 pt-0 bg-transparent">
                <div className="bg-emerald-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-4xl font-bold font-heading mb-6">Own a Slice of Paradise</h2>
                        <p className="text-white/70 mb-10 text-lg">
                            Limited estates available in the 2024 allocation. Fully managed with buy-back options for the produce.
                        </p>
                        <div className="flex flex-col md:flex-row justify-center gap-4">
                            <button className="bg-white text-emerald-900 font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-lg">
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
