"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Coffee, Mountain, Bean, Home, ArrowRight, Sun, Droplets, Wind } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

// Process Step Component
const ProcessStep = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <div className="flex flex-col items-center text-center group">
        <div className="h-16 w-16 bg-amber-900/10 text-amber-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold font-heading text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{desc}</p>
    </div>
);

export default function CoffeeEstatesPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF7]"> {/* Warm off-white background */}
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-stone-900">
                {/* Background Placeholder - Would be a misty estate video/image */}
                <div className="absolute inset-0 z-0 bg-stone-900/80" />

                <div className="container relative z-10 px-4 md:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="flex justify-center mb-6">
                            <Coffee className="h-12 w-12 text-amber-500/80" />
                        </div>
                        <h1 className="text-5xl md:text-8xl font-bold font-heading text-white tracking-tight mb-8">
                            Live the <br />
                            <span className="text-amber-500 italic font-serif">Planter's Life.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto font-light leading-relaxed mb-12">
                            Own a piece of the Western Ghats history. A heritage estate, a holiday manor, and a legacy that carries your name on a private label coffee.
                        </p>
                        <Button className="rounded-full bg-amber-600 hover:bg-amber-700 text-white px-10 py-8 text-xl shadow-2xl transition-all hover:scale-105">
                            Book an Estate Visit
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* --- BEAN TO CUP STORY --- */}
            <SectionWrapper className="bg-white">
                <SectionHeading
                    centered
                    title="The Bean-to-Cup Journey"
                    subtitle="Experience the pride of serving coffee grown on your own land. We manage the agronomy; you enjoy the terroir."
                />

                <div className="relative mt-16">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-amber-100 -z-10" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <ProcessStep
                            icon={Mountain}
                            title="Terroir"
                            desc="Grown at 3,500ft elevation in the shade of silver oaks, ensuring slow ripening and complex flavor profiles."
                        />
                        <ProcessStep
                            icon={Bean}
                            title="Harvest"
                            desc="Selective hand-picking of only the ripest red cherries during the misty winter harvest season."
                        />
                        <ProcessStep
                            icon={Sun}
                            title="Processing"
                            desc="Sun-dried on brick patios or wet-processed for that crisp, clean acidity characteristic of premium Arabica."
                        />
                        <ProcessStep
                            icon={Coffee}
                            title="Private Reserve"
                            desc="Roasted to your preference and packaged under your own family name family crest."
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* --- LIFESTYLE & HOSPITALITY --- */}
            <SectionWrapper className="bg-stone-50 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative h-[600px] w-full rounded-2xl overflow-hidden bg-stone-200 shadow-2xl">
                            {/* Image Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic text-2xl">
                                (Image: Heritage Bungalow with Fireplace)
                            </div>
                            {/* Overlay Card */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-xl border border-stone-100 shadow-lg">
                                <div className="flex items-center gap-4">
                                    <Home className="h-10 w-10 text-amber-700" />
                                    <div>
                                        <h4 className="font-bold text-stone-900 text-lg">The Estate Bungalow</h4>
                                        <p className="text-stone-600 text-sm">Your private retreat in the hills.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Hospitality Model</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-stone-900 mt-4 mb-6">
                            Buy a Holiday Home.<br />
                            Let it Pay for Itself.
                        </h2>
                        <p className="text-lg text-stone-600 leading-relaxed mb-8">
                            Your estate isn't just land; it's a destination. When you aren't enjoying the misty mornings and fireplace evenings, our hospitality partners manage your bungalow as a premium homestay.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                "30 Nights/Year Complimentary Stay for Owners",
                                "Revenue Share from Premium Hospitality Operations",
                                "Fully Managed Housekeeping & Concierge",
                                "Access to Exclusive Planter's Club Events"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-stone-800 font-medium">
                                    <ArrowRight className="h-5 w-5 text-amber-600" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-50 px-8 py-6 rounded-full text-lg">
                            Explore Revenue Model
                        </Button>
                    </div>
                </div>
            </SectionWrapper>

            {/* --- HERITAGE GRID --- */}
            <SectionWrapper className="bg-white">
                <SectionHeading title="The Legacy Collection" subtitle="A glimpse into the architecture and biodiversity of our estates." />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[500px]">
                    <div className="col-span-2 row-span-2 bg-stone-100 rounded-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                        <span className="absolute bottom-4 left-4 text-white font-bold text-xl">The Manor</span>
                    </div>
                    <div className="bg-stone-100 rounded-2xl relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-stone-400">Coffee Flower</div>
                    </div>
                    <div className="bg-stone-100 rounded-2xl relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-stone-400">Harvest</div>
                    </div>
                    <div className="col-span-2 bg-stone-100 rounded-2xl relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-stone-400">Misty Hills</div>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
