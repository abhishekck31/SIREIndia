"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Sprout, Shovel, Users, Smile, Check, X, Wifi, Shield, Salad, Warehouse, Tractor } from "lucide-react";
import { motion } from "framer-motion";

// Timeline Step
const Step = ({ number, title, sub, icon: Icon }: { number: string, title: string, sub: string, icon: any }) => (
    <div className="relative flex-1 text-center px-4">
        <div className="mx-auto w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xl font-bold mb-6 border-4 border-white shadow-lg relative z-10">
            <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{sub}</p>
    </div>
);

// Comparison Row
const CompareRow = ({ feature, self, us }: { feature: string, self: string, us: string }) => (
    <div className="grid grid-cols-3 border-b border-slate-100 py-6 hover:bg-slate-50 transition-colors px-6">
        <div className="font-bold text-slate-700">{feature}</div>
        <div className="text-red-500 flex items-center gap-2 text-sm font-medium">
            <X className="h-4 w-4 shrink-0" /> {self}
        </div>
        <div className="text-green-600 flex items-center gap-2 text-sm font-bold">
            <Check className="h-4 w-4 shrink-0" /> {us}
        </div>
    </div>
);

export default function FarmlandsPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-green-950">
                {/* Background Placeholder */}
                <div className="absolute inset-0 z-0 bg-green-900/60" />

                <div className="container relative z-10 px-4 md:px-6 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-green-400/20 border border-green-400/30 text-green-300 text-sm font-semibold tracking-wider uppercase mb-6">
                            Managed Ownership Model
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight mb-8">
                            The Joy of Farming.<br />
                            <span className="text-green-400">The Ease of Ownership.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-green-100 max-w-2xl mx-auto font-light leading-relaxed mb-12">
                            Own a productive farm without lifting a shovel. We handle the soil, the seeds, and the security. You simply harvest the peace of mind.
                        </p>
                        <Button className="rounded-full bg-green-600 hover:bg-green-700 text-white px-10 py-8 text-xl shadow-xl">
                            Find Your Plot
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* --- HOW IT WORKS (Timeline) --- */}
            <SectionWrapper className="bg-slate-50">
                <SectionHeading
                    centered
                    title="The 'Co-Farmer' Experience"
                    subtitle="From registration to harvest, our managed model ensures your asset protects itself and grows comfortably."
                />

                <div className="relative mt-20">
                    <div className="hidden md:block absolute top-8 left-10 right-10 h-1 bg-gradient-to-r from-green-200 via-green-400 to-green-200 rounded-full -z-0" />

                    <div className="flex flex-col md:flex-row gap-12 md:gap-4 relative z-10">
                        <Step number="01" title="Selection" sub="Choose your plot based on soil type & view." icon={Users} />
                        <Step number="02" title="Development" sub="We install fencing, drip irrigation & saplings." icon={Tractor} />
                        <Step number="03" title="Maintenance" sub="Our agronomists track health & nutrition daily." icon={Sprout} />
                        <Step number="04" title="Enjoyment" sub="Visit your farmhouse, stay, and harvest." icon={Smile} />
                    </div>
                </div>
            </SectionWrapper>

            {/* --- COMPARISON TABLE --- */}
            <SectionWrapper className="bg-white">
                <div className="max-w-5xl mx-auto border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                    <div className="grid grid-cols-3 bg-slate-900 text-white p-6 text-lg font-bold">
                        <div>Aspect</div>
                        <div className="text-red-300">Buying Land Yourself</div>
                        <div className="text-green-300">Managed Farmland</div>
                    </div>

                    <div className="bg-white">
                        <CompareRow feature="Land Security" self="High encroachment risk" us="24/7 Gated & Guarded" />
                        <CompareRow feature="Legal Due Diligence" self="Complex & risky" us="Clear Titles & Verified" />
                        <CompareRow feature="Maintenance Effort" self="Daily manual labor" us="Zero effort (Professional Team)" />
                        <CompareRow feature="Amenities" self="None (Build yourself)" us="Clubhouse, Wi-Fi, Roads" />
                        <CompareRow feature="Community" self="Isolated" us="Like-minded Network" />
                    </div>
                </div>
            </SectionWrapper>

            {/* --- AMENITIES GRID --- */}
            <SectionWrapper className="bg-green-50/50">
                <SectionHeading title="Sanctuary Amenities" subtitle="A retreat designed for modern comfort amidst nature." centered />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mt-8">
                    {[
                        { icon: Shield, label: "Gated Security" },
                        { icon: Warehouse, label: "Clubhouse Access" },
                        { icon: Wifi, label: "Wi-Fi Zones" },
                        { icon: Salad, label: "Organic Veggie Basket" },
                        { icon: Tractor, label: "Farm Equipment" },
                        { icon: Sprout, label: "Nursery Support" },
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-green-100 flex flex-col items-center justify-center gap-4 hover:-translate-y-1 transition-transform">
                            <item.icon className="h-8 w-8 text-green-600" />
                            <span className="font-bold text-slate-700">{item.label}</span>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
