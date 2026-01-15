"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { FileText, Shield, Download, Lock, Smartphone, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// FAQ Component
function FAQItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none"
            >
                <span className="text-lg font-bold text-slate-800">{question}</span>
                {isOpen ? <ChevronUp className="h-5 w-5 text-primary" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
            </button>
            <div
                className={cn(
                    "text-slate-600 leading-relaxed transition-all duration-300 ease-in-out overflow-hidden",
                    isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
            >
                {answer}
            </div>
        </div>
    );
}

export default function TransparencyPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        { q: "What if the company dissolves?", a: "The land is registered in YOUR name with absolute sale deeds. The asset (land + trees) is yours. The maintenance agreement is a separate service contract. In the unlikely event of company dissolution, the owners' association takes over the vendor management." },
        { q: "Can I sell my land later?", a: "Yes. It is a freehold property. You can sell it to anyone at any time. We also offer a resale assistance desk to help you find buyers within our investor network." },
        { q: "Is agricultural income tax-free?", a: "Yes, in India, agricultural income is exempt from Income Tax under Section 10(1) of the IT Act, provided it is the primary source of the income generator or specific state laws are met. Please consult a CA for your specific case." },
        { q: "Where does the water come from?", a: "We conduct detailed hydro-geological surveys before acquisition. We rely on a mix of borewells, rainwater harvesting ponds, and recharge pits to ensure water security even in lean years." },
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-32 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
                    <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 px-4 py-2 rounded-full mb-6 text-slate-300 text-sm">
                        <Lock className="h-4 w-4" /> Due Diligence Hub
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Radical Transparency.
                    </h1>
                    <p className="text-xl text-slate-400 font-light leading-relaxed">
                        We believe trust is built on verified documents, not marketing claims. Access every legal detail of our projects here.
                    </p>
                </div>
            </section>

            {/* --- DOCUMENT LIBRARY --- */}
            <SectionWrapper className="bg-slate-50">
                <SectionHeading
                    title="Legal Document Library"
                    subtitle="Click to preview the standard templates for our projects."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                    {[
                        { title: "Mother Deed", sub: "Root Ownership Trace", type: "Legal" },
                        { title: "Sale Agreement", sub: "Standard Draft", type: "Contract" },
                        { title: "Conversion Order", sub: "DC Approval", type: "Govt Order" },
                        { title: "Maintenance Contract", sub: "Service Level Agmt", type: "Service" },
                    ].map((doc, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all group cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-primary/10 transition-colors">
                                    <FileText className="h-6 w-6 text-slate-600 group-hover:text-primary" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-1 rounded text-slate-500">{doc.type}</span>
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">{doc.title}</h3>
                            <p className="text-sm text-slate-500 mb-6">{doc.sub}</p>
                            <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:underline">
                                <Download className="h-4 w-4" /> Preview PDF
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* --- OWNER'S APP DEMO --- */}
            <SectionWrapper className="bg-white">
                <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        <div>
                            <Smartphone className="h-12 w-12 text-primary mb-6" />
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Track Your Farm from Your Phone.</h2>
                            <p className="text-lg text-slate-300 leading-relaxed mb-8">
                                Transparency isn't just about papers; it's about real-time visibility. Our proprietary Owner's App gives you a window into your estate 24/7.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-slate-300">
                                    <div className="h-2 w-2 bg-green-500 rounded-full" /> Live CCTV Feeds
                                </li>
                                <li className="flex items-center gap-3 text-slate-300">
                                    <div className="h-2 w-2 bg-green-500 rounded-full" /> Soil Health Reports
                                </li>
                                <li className="flex items-center gap-3 text-slate-300">
                                    <div className="h-2 w-2 bg-green-500 rounded-full" /> Maintenance Schedules
                                </li>
                            </ul>
                            <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8">
                                Watch App Demo
                            </Button>
                        </div>
                        <div className="relative h-[400px] flex items-center justify-center">
                            {/* Phone Mockup Placeholder */}
                            <div className="w-64 h-full bg-slate-800 rounded-[3rem] border-8 border-slate-700 shadow-2xl flex items-center justify-center relative overflow-hidden">
                                <div className="absolute top-0 w-32 h-6 bg-slate-700 rounded-b-xl z-20" />
                                <div className="text-slate-500 text-center px-4">
                                    <p className="text-xs uppercase tracking-widest mb-2">Dashboard</p>
                                    <div className="h-32 w-full bg-slate-700/50 rounded-xl mb-4" />
                                    <div className="h-20 w-full bg-slate-700/50 rounded-xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                </div>
            </SectionWrapper>

            {/* --- HARD QUESTIONS (FAQ) --- */}
            <SectionWrapper className="bg-slate-50 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <HelpCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <SectionHeading title="Hard Questions" subtitle="We answer the tough ones upfront." centered />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 md:p-6">
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            question={faq.q}
                            answer={faq.a}
                            isOpen={openIndex === i}
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        />
                    ))}
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
