"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock, SectionHeader } from "@/components/ui/layout-primitives";
import { Coffee, Trees, Home, CloudRain, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ConnectivityMap } from "@/components/ui/map";

export default function CoffeeEstatePage() {
    return (
        <PageRoot>
            <Navbar />

            {/* Hero */}
            <HeroBlock
                title={
                    <>
                        Wake Up to the <br />
                        <span className="text-orange-600 block mt-2">Western Ghats.</span>
                    </>
                }
                subtitle="A recurring revenue stream that you can vacation in. Own a legacy coffee estate in the mist-laden hills of Sakleshpur."
                background="/assets/images/misty-coffee-estate.png"
            >
                <Link
                    href="#available-estates"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-lg hover:shadow-orange-200 inline-block"
                >
                    View Available Estates
                </Link>
            </HeroBlock>

            {/* The Triple Income Model */}
            <SectionBlock>
                <SectionHeader
                    title="Triple Income Stream"
                    subtitle="Maximize your returns with a diverse multi-crop ecosystem."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Robusta/Arabica Coffee",
                            yield: "Annual Harvest",
                            desc: "Premium grade beans exported to global markets.",
                            icon: <Coffee className="h-8 w-8 text-orange-600" />
                        },
                        {
                            title: "Black Pepper",
                            yield: "Up to 3kg/plant",
                            desc: "High-value spice intercropped on silver oak trees.",
                            icon: <Trees className="h-8 w-8 text-orange-600" />
                        },
                        {
                            title: "Silver Oak Timber",
                            yield: "Standard Asset",
                            desc: "Long-term timber value from shade trees.",
                            icon: <Trees className="h-8 w-8 text-orange-600" />
                        }
                    ].map((item, i) => (
                        <div key={i} className="group relative overflow-hidden p-10 bg-neutral-50 rounded-[2.5rem] text-center hover:bg-white border border-neutral-100 hover:border-neutral-200 transition-all duration-500 shadow-sm">
                            <div className="flex justify-center mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                                    {item.icon}
                                </div>
                            </div>
                            <h4 className="text-xl font-bold font-heading text-black mb-2">{item.title}</h4>
                            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-4">{item.yield}</p>
                            <p className="text-neutral-500 font-light">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            {/* The Lifestyle */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-tight">
                            Biophilic Luxury.
                        </h2>
                        <p className="text-neutral-500 text-lg leading-relaxed mb-8 font-light">
                            Imagine a villa with floor-to-ceiling glass, dissolving the barrier between you and the rainforest. Watching the monsoon rains sweep across the valley from your private deck.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 p-6 bg-neutral-50 rounded-2xl border border-neutral-100">
                                <CloudRain className="text-orange-600 h-8 w-8" />
                                <div>
                                    <h4 className="font-bold text-black">Monsoon Magic</h4>
                                    <p className="text-neutral-500 text-sm">Average Rainfall: 2500mm</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-6 bg-neutral-50 rounded-2xl border border-neutral-100">
                                <Home className="text-orange-600 h-8 w-8" />
                                <div>
                                    <h4 className="font-bold text-black">Managed Living</h4>
                                    <p className="text-neutral-500 text-sm">Estate Manager Quarters included</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[600px] rounded-[2.5rem] overflow-hidden shadow-lg">
                        <img
                            src="/assets/images/forest-cabin-luxury.png"
                            alt="Misty Cabin"
                            className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </div>
            </SectionBlock>

            {/* Dark Map Section */}
            <SectionBlock variant="black">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Western Ghats Corridor</h2>
                    <p className="text-neutral-400">High-altitude plantations connected to key export hubs.</p>
                </div>
                <div className="h-[30rem] w-full max-w-5xl mx-auto rounded-[2rem] overflow-hidden border border-white/10">
                    <ConnectivityMap
                        dots={[
                            { start: { lat: 13.3153, lng: 75.7754 }, end: { lat: 12.9141, lng: 74.8560 } },
                            { start: { lat: 12.4244, lng: 75.7382 }, end: { lat: 12.9141, lng: 74.8560 } },
                            { start: { lat: 12.9792, lng: 75.7880 }, end: { lat: 13.0072, lng: 76.0960 } },
                        ]}
                        lineColor="#ea580c" // Orange-600
                    />
                </div>
            </SectionBlock>

            {/* CTA */}
            <SectionBlock>
                <div className="text-center py-12" id="available-estates">
                    <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-8">
                        Own a Slice of Paradise.
                    </h2>
                    <p className="text-xl text-neutral-500 font-light max-w-2xl mx-auto mb-12">
                        Limited estates available in the 2026 allocation. Fully managed with buy-back options.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="bg-black text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-neutral-800 transition-all">
                            Download Guide
                        </button>
                        <Link
                            href="/contact"
                            className="border border-neutral-200 text-black px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase hover:border-black transition-all flex items-center justify-center gap-2"
                        >
                            Book Estate Visit <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </SectionBlock>

            <Footer />
        </PageRoot>
    );
}
