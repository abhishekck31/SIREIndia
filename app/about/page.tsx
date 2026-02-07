"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock, SectionHeader } from "@/components/ui/layout-primitives";
import { ArrowRight, UserCircle2, Sprout, Scale } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <PageRoot>
            <Navbar />

            {/* Hero */}
            <HeroBlock
                title={
                    <>
                        Guardians of <br />
                        <span className="text-orange-600 block mt-2">Wealth & Earth.</span>
                    </>
                }
                subtitle="Bridging the gap between institutional-grade agricultural assets and private wealth. A legacy of trust, sustainability, and scientific rigour."
            // Optional: We could use a background image here if desired, but keeping it minimal for now as requested "Primary background white"
            // If the user wants the image back, we can add background="/path/to/image.jpg"
            />

            {/* Vision Section */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold tracking-tight text-black mb-4">Our Vision</h2>
                            <p className="text-neutral-500 text-lg leading-relaxed">
                                To be India's most trusted partner for managed agricultural investments.
                            </p>
                        </div>
                        <div className="space-y-6 text-neutral-600 text-lg leading-relaxed font-light">
                            <p>
                                At SIRE INDIA INFRA TECH, we believe that land is the only asset that truly lasts. However, true value is unlocked only through professional management and scientific stewardship.
                            </p>
                            <p>
                                We create thriving ecosystems where sandalwood plantations and coffee estates flourish under expert care, providing our investors with not just financial returns, but a tangible connection to nature and a legacy for their children.
                            </p>
                        </div>
                    </div>
                    <div className="relative h-[500px] w-full bg-neutral-100 rounded-[2.5rem] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1533158326339-dae88f76e9c8?q=80&w=2938&auto=format&fit=crop"
                            alt="Vision"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                </div>
            </SectionBlock>

            {/* Expertise Section */}
            <SectionBlock>
                <SectionHeader
                    title="The Human Expertise"
                    subtitle="Data-driven farming requires a world-class team."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    {[
                        {
                            role: "Chief Agronomist",
                            desc: "Specialist in silviculture and soil nutrition.",
                            icon: <Sprout className="w-10 h-10 text-orange-600" />
                        },
                        {
                            role: "Hydro-Geologist",
                            desc: "Expert in water table management and aquifers.",
                            icon: <UserCircle2 className="w-10 h-10 text-orange-600" />
                        },
                        {
                            role: "Legal Advisor",
                            desc: "Ensures 100% compliance and clear titles.",
                            icon: <Scale className="w-10 h-10 text-orange-600" />
                        }
                    ].map((item, i) => (
                        <div key={i} className="bg-neutral-50 p-10 rounded-[2rem] text-center hover:bg-white border border-neutral-100 hover:border-neutral-200 transition-all duration-300">
                            <div className="flex justify-center mb-6">
                                <div className="w-20 h-20 rounded-full bg-white border border-neutral-100 flex items-center justify-center shadow-sm">
                                    {item.icon}
                                </div>
                            </div>
                            <h3 className="font-bold text-xl text-black mb-4">{item.role}</h3>
                            <p className="text-neutral-500 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            {/* Sustainability Section - Dark Card for contrast */}
            <SectionBlock variant="black">
                <div className="text-center max-w-4xl mx-auto py-12">
                    <h2 className="text-4xl font-bold text-white mb-8">Commitment to Sustainability</h2>
                    <p className="text-xl text-neutral-400 leading-relaxed font-light mb-12">
                        Every project we undertake is rigorously evaluated for its environmental impact. We employ drip irrigation, organic fertilizers, and permaculture principles to ensure that our farming improves the land rather than depleting it.
                    </p>
                    <div className="flex justify-center">
                        <Link href="/transparency" className="text-orange-500 font-bold uppercase tracking-widest text-sm hover:text-orange-400 flex items-center gap-2">
                            View Our Reports <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </SectionBlock>

            {/* Final CTA */}
            <SectionBlock>
                <div className="text-center py-12">
                    <h2 className="text-4xl md:text-6xl font-bold text-black tracking-tight mb-8">
                        Join the Guardians.
                    </h2>
                    <Link
                        href="/contact"
                        className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-12 py-5 rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-lg hover:shadow-xl hover:scale-105"
                    >
                        Start Your Journey
                    </Link>
                </div>
            </SectionBlock>

            <Footer />
        </PageRoot>
    );
}
