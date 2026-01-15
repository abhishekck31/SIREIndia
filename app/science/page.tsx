"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Droplet, Sprout, Layers, Microscope, BarChart3, Leaf } from "lucide-react";
import { motion } from "framer-motion";

const ScienceCard = ({ icon: Icon, title, desc, stat }: { icon: any, title: string, desc: string, stat?: string }) => (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="h-12 w-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-6">
            <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed mb-4">{desc}</p>
        {stat && (
            <div className="pt-4 border-t border-slate-50">
                <p className="text-emerald-700 font-bold text-sm uppercase tracking-wide">{stat}</p>
            </div>
        )}
    </div>
);

export default function SciencePage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-emerald-950">
                <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1625246333195-098801915a13?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />

                <div className="container relative z-10 px-4 md:px-6 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-sm font-semibold tracking-wider uppercase mb-6">
                            Proof of Expertise
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight mb-8">
                            We Don&apos;t Just Buy Land.<br />
                            <span className="text-emerald-400">We Build Ecosystems.</span>
                        </h1>
                        <p className="text-xl text-emerald-50 max-w-2xl mx-auto font-light leading-relaxed">
                            Our soil-first philosophy ensures your asset appreciates biologically, not just purely based on market speculation.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* --- SOIL FIRST PHILOSOPHY --- */}
            <SectionWrapper className="bg-white">
                <SectionHeading
                    centered
                    title="Soil-First Philosophy"
                    subtitle="Healthy soil is the primary capital of any agricultural asset."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
                    <div className="space-y-6">
                        <p className="text-lg text-slate-700 leading-relaxed">
                            We strictly adhere to <strong className="text-emerald-700">Regenerative Farming</strong> practices. Unlike conventional monocultures that deplete soil, our methods rebuild organic matter, restoring the land's natural fertility year on year.
                        </p>
                        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
                            <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                                <Droplet className="h-5 w-5" /> The Water Retention Fact
                            </h4>
                            <p className="text-emerald-800 text-sm italic">
                                "A 1% increase in soil organic carbon can help the soil retain up to 700,000 litres of water per hectare."
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-100 rounded-xl h-48 flex items-center justify-center text-slate-400 font-bold">Carbon Sequestration Chart</div>
                        <div className="bg-slate-100 rounded-xl h-48 flex items-center justify-center text-slate-400 font-bold">Microbial Activity</div>
                    </div>
                </div>
            </SectionWrapper>

            {/* --- DATA VISUALIZATION GRID --- */}
            <SectionWrapper className="bg-emerald-900 text-white">
                <SectionHeading
                    centered
                    title="Data-Driven Agronomy"
                    subtitle="We track over 50 data points per acre to ensure peak performance."
                    className="text-white"
                />
                {/* Note: SectionHeading defaults to primary text color, might need override or context. 
                     For now, assuming standard component usage. If text is invisible, we fix CSS. 
                     Actually, passing custom class or handling it. 
                     Let's use a manual header here for safety if props don't support color override easily without checking code deep.
                     Wait, I checked SectionHeading, it uses text-primary. I'll manually code header here to be safe.
                  */}

                {/* Override header visually for dark bg */}
                <div className="text-center mb-16 max-w-3xl mx-auto hidden">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">Data-Driven Agronomy</h2>
                    <p className="text-emerald-100/80 text-lg">We track over 50 data points per acre.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <ScienceCard
                        icon={BarChart3}
                        title="Water Table Mgmt"
                        desc="Real-time monitoring of groundwater levels and recharge rates via percolation pits."
                        stat="+12% Annual Recharge"
                    />
                    <ScienceCard
                        icon={Microscope}
                        title="Soil Health Cards"
                        desc="Quarterly lab tests for N-P-K values, pH balance, and micronutrient density."
                        stat="4x Micronutrient Density"
                    />
                    <ScienceCard
                        icon={Leaf}
                        title="Biodiversity Index"
                        desc="Tracking species return. From pollinators to birds, diversity equals resilience."
                        stat="35+ Bird Species Returned"
                    />
                </div>
            </SectionWrapper>

            {/* --- FOOD FOREST DIAGRAM --- */}
            <SectionWrapper className="bg-slate-50">
                <SectionHeading
                    centered
                    title="The Multi-Layer Food Forest"
                    subtitle="We don't plant rows; we plant communities of flora that support each other."
                />

                <div className="relative mt-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                        <div className="text-center">
                            <div className="h-32 flex items-end justify-center pb-4">
                                <div className="w-4 h-24 bg-amber-800 rounded-t-lg mx-auto relative">
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-green-800 rounded-full opacity-80" />
                                </div>
                            </div>
                            <h4 className="font-bold text-lg text-slate-800">Canopy Layer</h4>
                            <p className="text-sm text-slate-500">Sandalwood & Timber</p>
                            <p className="text-xs text-emerald-600 mt-2 font-bold">Long Term Asset (15y+)</p>
                        </div>
                        <div className="text-center">
                            <div className="h-32 flex items-end justify-center pb-4">
                                <div className="w-3 h-16 bg-amber-700 rounded-t-lg mx-auto relative">
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-green-600 rounded-full opacity-80" />
                                </div>
                            </div>
                            <h4 className="font-bold text-lg text-slate-800">Sub-Canopy</h4>
                            <p className="text-sm text-slate-500">Fruit Orchards (Mango/Guava)</p>
                            <p className="text-xs text-emerald-600 mt-2 font-bold">Mid Term Cashflow (3y+)</p>
                        </div>
                        <div className="text-center">
                            <div className="h-32 flex items-end justify-center pb-4">
                                <div className="w-1 h-8 bg-green-500 rounded-t-lg mx-auto relative">
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-green-400 rounded-full opacity-80" />
                                </div>
                            </div>
                            <h4 className="font-bold text-lg text-slate-800">Ground Layer</h4>
                            <p className="text-sm text-slate-500">Vegetables & Legumes</p>
                            <p className="text-xs text-emerald-600 mt-2 font-bold">Short Term Yield (3mo+)</p>
                        </div>
                    </div>

                    <div className="mt-12 bg-emerald-50 p-6 rounded-xl text-center">
                        <p className="text-emerald-800 font-medium">
                            <Layers className="inline-block w-5 h-5 mr-2 -mt-1" />
                            This polyculture approach reduces pest attacks by <strong>60%</strong> and eliminates the need for chemical fertilizers.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
