"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Sprout, TrendingUp, Lock, FileText, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// --- Components for this page ---

function AccordionItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="border border-border/60 rounded-xl bg-white overflow-hidden transition-all duration-300 hover:shadow-md">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-6 text-left"
            >
                <span className="text-lg font-bold text-foreground">{question}</span>
                {isOpen ? <ChevronUp className="h-5 w-5 text-primary" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
            </button>
            <div
                className={cn(
                    "px-6 text-muted-foreground transition-all duration-300 ease-in-out overflow-hidden",
                    isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
            >
                {answer}
            </div>
        </div>
    );
}

const RiskAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const items = [
        {
            q: "What if a tree dies?",
            a: "We provide comprehensive tree insurance and a 1-to-1 replacement policy during the initial 3 years. Our expert agronomy team monitors health daily to prevent mortality."
        },
        {
            q: "How do you prevent theft?",
            a: "Our reserves are protected by 24/7 laser perimeter fencing, trained dog squads (Belgian Malinois), CCTV surveillance, and individual RFID tagging for every sandalwood tree."
        },
        {
            q: "Is the harvest guaranteed?",
            a: "While biological growth varies, we adhere to strict precision farming protocols to maximize heartwood yield. We base our projections on conservative estimates to ensure realistic expectations."
        },
        {
            q: "Who handles the legal permits?",
            a: "SIRE India handles the entire bureaucracy. From harvest applications to checking heartwood content with government officers and obtaining Transit Passes (TP), we manage the end-to-end process."
        }
    ];

    return (
        <div className="space-y-4 max-w-3xl mx-auto">
            {items.map((item, i) => (
                <AccordionItem
                    key={i}
                    question={item.q}
                    answer={item.a}
                    isOpen={openIndex === i}
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                />
            ))}
        </div>
    );
};

export default function SandalwoodReservesPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900">
                {/* Background Concept - Gradient/Image Placeholder */}
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-900/60 to-slate-900/90" />
                {/* In a real scenario, use <Image src="/sandalwood-hero.jpg" ... /> here */}

                <div className="container relative z-10 px-4 md:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold tracking-wider uppercase mb-6">
                            The Biological Compounder
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-white tracking-tight mb-6">
                            Grow Wealth <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 font-serif italic">
                                While You Sleep.
                            </span>
                        </h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-10">
                            Indian Sandalwood (Santalum Album) is the world's most valuable timber.
                            Secure a legacy asset that compounds biologically over 15 years.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 px-8 py-6 text-lg">
                                Request Private Brochure
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg">
                                View Project Details
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* --- COMPLIANCE / LEGAL SHIELD --- */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <SectionHeading
                            title="100% Compliant with Karnataka Tree Act"
                            subtitle="Sandalwood ownership is strictly regulated. We ensure every square inch of your asset is legally secure and government-recognized."
                        />

                        <div className="space-y-6 mt-8">
                            {[
                                "Clear Titles & Patta Registration",
                                "Government RFID Tagging for Every Tree",
                                "Official Harvest Permits Procured by Us",
                                "Transit Pass (TP) for Transport & Sale"
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                                    <div className="mt-1 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                                        <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                    <span className="text-lg font-medium text-slate-800">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        {/* Abstract Representation of Documents */}
                        <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3" />
                        <div className="relative bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
                            <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-6">
                                <FileText className="h-10 w-10 text-primary" />
                                <div>
                                    <h3 className="text-xl font-bold text-foreground">Legal & Due Diligence</h3>
                                    <p className="text-sm text-muted-foreground">Transparency First Protocol</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg">
                                    <span className="text-slate-600">Mother Deed</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">VERIFIED</span>
                                </div>
                                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg">
                                    <span className="text-slate-600">Encumbrance Cert (EC)</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">CLEAR</span>
                                </div>
                                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg">
                                    <span className="text-slate-600">Conversion Order</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">CX APPROVED</span>
                                </div>
                            </div>
                            <Button className="w-full mt-6 bg-slate-900 text-white hover:bg-slate-800">
                                Download Legal Pack
                            </Button>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* --- MATH OF PATIENCE (GROWTH) --- */}
            <SectionWrapper className="bg-slate-50">
                <SectionHeading
                    centered
                    title="The Math of Patience"
                    subtitle="Understanding Biological Compounding. Sandalwood creates its core value (Heartwood) exponentially after the 8th year."
                />

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/30 transition-colors">
                        <div className="h-12 w-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-6">
                            <Sprout className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Years 1-7</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">Vegetative Growth.</strong> The tree focuses on establishing root systems and biomass. No heartwood is formed yet.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-primary relative transform md:-translate-y-4">
                        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                            Critical Phase
                        </div>
                        <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Years 8-12</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">Heartwood Initiation.</strong> The scented oil begins to accumulate in the core. Security becomes paramount during this phase.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-primary/30 transition-colors">
                        <div className="h-12 w-12 bg-green-100 text-green-700 rounded-xl flex items-center justify-center mb-6">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Years 13-15</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">Exponential Compounding.</strong> Oil density maximizes. The asset value grows significantly faster than inflation in these final years.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            {/* --- RISK MITIGATION (ACCORDION) --- */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <h2 className="text-3xl font-bold font-heading text-primary mb-6">Risks & Mitigation</h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Agriculture carries inherent risks. We don't hide them; we engineer solutions to mitigate them. Here is how we protect your asset.
                        </p>
                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-3 mb-2">
                                <Lock className="h-5 w-5 text-accent" />
                                <span className="font-bold text-foreground">Security Protocol</span>
                            </div>
                            <p className="text-sm text-slate-500">
                                Our estates are 24/7 guarded zones with restricted access policies similar to high-security vaults.
                            </p>
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        <RiskAccordion />
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
