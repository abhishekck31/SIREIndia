"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock, SectionHeader } from "@/components/ui/layout-primitives";
import { TreePine, ShieldCheck, Microscope, Landmark, LineChart, TrendingUp, ArrowRight } from "lucide-react";
import { ROICalculator } from "@/components/tools/ROICalculator";
import { InteractiveMasterPlan } from "@/components/ui/InteractiveMasterPlan";
import { ConnectivityMap } from "@/components/ui/map";
import Link from "next/link";

export default function SandalwoodPage() {
    return (
        <PageRoot>
            <Navbar />

            {/* Project Hero */}
            <HeroBlock
                title={
                    <>
                        The 15-Year <br />
                        <span className="text-orange-600 block mt-2">Legacy.</span>
                    </>
                }
                subtitle="Heartwood fetches ₹10,000/kg. Projected potential of ₹4 Cr per acre at maturity. Invest in the world's most valuable wood while we heal the soil for you."
                background="/assets/images/sandalwood-plantation.png"
            >
                <div className="flex gap-4 justify-center">
                    <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-widest text-xs px-10 py-5 rounded-full transition-all shadow-lg">
                        Analyze Financials
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold uppercase tracking-widest text-xs px-10 py-5 rounded-full backdrop-blur-md transition-all">
                        Download Guide
                    </button>
                </div>
            </HeroBlock>

            {/* Project Specifications */}
            <SectionBlock>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-neutral-100">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Location</p>
                        <p className="text-xl font-bold text-black">Gauribidanur</p>
                        <p className="text-xs text-neutral-500 mt-1">75 mins from Airport</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Soil & Water</p>
                        <p className="text-xl font-bold text-black">Red Loam</p>
                        <p className="text-xs text-neutral-500 mt-1">Abundant Borewell</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Plantation</p>
                        <p className="text-xl font-bold text-black">Sandalwood</p>
                        <p className="text-xs text-neutral-500 mt-1">+ Host Plants</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Plot Size</p>
                        <p className="text-xl font-bold text-black">5 Gu / 6000 Sqft</p>
                        <p className="text-xs text-neutral-500 mt-1">Freehold Ownership</p>
                    </div>
                </div>
            </SectionBlock>

            {/* Economics Section */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <SectionHeader
                            title="How This Farm Makes Money"
                            subtitle="Investment logic driven by land appreciation and timber wealth."
                        />
                        <div className="space-y-8 mt-8">
                            <div className="flex gap-6 p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100">
                                <div className="h-12 w-12 shrink-0 rounded-2xl bg-white flex items-center justify-center text-orange-600 shadow-sm border border-neutral-100">
                                    <TrendingUp className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-black mb-1">1. Land Appreciation</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">Driven by the rapid expansion of the Bangalore-Gauribidanur industrial corridor. Historic growth of 12-15% CAGR.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100">
                                <div className="h-12 w-12 shrink-0 rounded-2xl bg-white flex items-center justify-center text-orange-600 shadow-sm border border-neutral-100">
                                    <LineChart className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-black mb-1">2. Operational Yield</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">Revenue from short-term intercrops and host plants, offsetting annual maintenance costs.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100">
                                <div className="h-12 w-12 shrink-0 rounded-2xl bg-white flex items-center justify-center text-orange-600 shadow-sm border border-neutral-100">
                                    <Landmark className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-black mb-1">3. Timber Wealth</h4>
                                    <p className="text-neutral-500 text-sm leading-relaxed">The "Red Gold" harvest. 15-year maturity cycle with expected yields of 15-20kg heartwood per tree.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative h-[600px] bg-neutral-100 rounded-[2.5rem] overflow-hidden shadow-lg">
                        <img
                            src="https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2000&auto=format&fit=crop"
                            alt="Sandalwood Growth"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </SectionBlock>

            {/* The Science Layer */}
            <SectionBlock>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-black mb-4">Host Plant Agronomy</h2>
                    <p className="text-neutral-500 max-w-2xl mx-auto">
                        Sandalwood is a hemiparasite. It cannot thrive alone. At SIRE, we cultivate a complex 3-tier biological support system to maximize heartwood formation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {[
                        { title: "Primary Host", plant: "Alternanthera", purpose: "Nutrient transfer for initial seedling phase." },
                        { title: "Intermediate Host", plant: "Casuarina", purpose: "Nitrogen fixation and root support." },
                        { title: "Long-Term Host", plant: "Melia Dubia", purpose: "Sustainable shade and structural integrity." }
                    ].map((host, i) => (
                        <div key={i} className="p-10 rounded-[2.5rem] bg-neutral-50 border border-neutral-100 hover:bg-white hover:border-neutral-200 transition-all duration-300">
                            <div className="flex justify-center mb-6">
                                <Microscope className="h-10 w-10 text-orange-600" />
                            </div>
                            <h4 className="text-orange-600 font-bold uppercase tracking-widest text-[10px] mb-2">{host.title}</h4>
                            <h5 className="text-2xl font-bold text-black mb-4">{host.plant}</h5>
                            <p className="text-neutral-500 font-light text-sm">{host.purpose}</p>
                        </div>
                    ))}
                </div>

                {/* Map Insert */}
                <div className="mt-16 bg-black rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
                    <div className="text-center mb-8 relative z-10">
                        <h3 className="text-2xl font-bold text-white">Strategic Sandalwood Belt</h3>
                        <p className="text-sm text-neutral-400">Optimized for heartwood formation in the Mysore-Chamarajanagar-Bangalore triangle.</p>
                    </div>
                    <div className="h-[25rem] w-full max-w-4xl mx-auto rounded-xl overflow-hidden border border-white/10 relative z-10">
                        <ConnectivityMap
                            dots={[
                                { start: { lat: 12.2958, lng: 76.6394 }, end: { lat: 12.9716, lng: 77.5946 } },
                                { start: { lat: 11.9261, lng: 76.9437 }, end: { lat: 12.2958, lng: 76.6394 } },
                                { start: { lat: 12.4244, lng: 75.7382 }, end: { lat: 12.2958, lng: 76.6394 } },
                            ]}
                            lineColor="#ea580c"
                        />
                    </div>
                </div>
            </SectionBlock>

            {/* Infrastructure Specification */}
            <SectionBlock>
                <SectionHeader title="Project Alpha" subtitle="The Managed Specification" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-center">
                    {[
                        { icon: <ShieldCheck />, title: "3-Tier Biosecurity", desc: "8-foot solar fencing, perimeter trenching, and 24/7 AI-monitored surveillance." },
                        { icon: <TreePine />, title: "Precision Osmosis", desc: "Digital drip irrigation system ensuring zero root-rot and optimal hydration." },
                        { icon: <LineChart />, title: "Transparency Dashboard", desc: "Live feed of girth, height, and soil health metrics for your specific plot." }
                    ].map((spec, i) => (
                        <div key={i} className="flex flex-col items-center p-8 transition-colors">
                            <div className="h-16 w-16 bg-orange-50 flex items-center justify-center rounded-2xl text-orange-600 mb-6 border border-orange-100">
                                {spec.icon}
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-black">{spec.title}</h4>
                            <p className="text-neutral-500 font-light leading-relaxed">{spec.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            <SectionBlock variant="white">
                <InteractiveMasterPlan />
                <div className="h-20" />
                <ROICalculator />
            </SectionBlock>

            {/* CTA */}
            <SectionBlock variant="black">
                <div className="max-w-4xl mx-auto text-center py-12">
                    <h4 className="text-white text-3xl md:text-5xl font-bold mb-8">The 50:50 Harvest Model</h4>
                    <p className="text-neutral-400 max-w-2xl mx-auto font-light mb-12 text-lg leading-relaxed">
                        Transparent ownership. We manage, secure, and grow your trees. At harvest, we share the net proceeds transparently. 100% land ownership remains with you.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-[.2em] text-xs px-12 py-5 rounded-full transition-all shadow-lg hover:shadow-orange-900/50"
                    >
                        Schedule Site Visit
                    </Link>
                </div>
            </SectionBlock>

            <Footer />
        </PageRoot>
    );
}
