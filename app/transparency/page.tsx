"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { FileText, Download, CheckCircle, AlertTriangle } from "lucide-react";

export default function TransparencyPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        No-Nonsense <br />
                        <span className="text-primary italic font-serif">Legal Clarity.</span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
                        We don't sell "plots". We transfer clear, marketable titles backed by 50+ years of parent deed traceability. Here is exactly what you get.
                    </p>
                </div>
            </section>

            {/* Legal Checklist */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">The Checklist</h2>
                        <h3 className="text-3xl font-bold font-heading mb-8">Every Purchase Includes</h3>
                        <div className="space-y-6">
                            {[
                                "Absolute Sale Deed (Registered)",
                                "Khata & Mutation (Electronic Digital Record)",
                                "Form 9 & 11 (E-Swathu)",
                                "Encumbrance Certificate (30 Years)",
                                "PTCL Clearance (SC/ST Land Protection Check)",
                                "Section 79 A&B Compliance (2020 Reforms)"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <CheckCircle className="h-6 w-6 text-emerald-500" />
                                    <span className="font-bold text-slate-800">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200">
                        <h3 className="text-2xl font-bold font-heading mb-6">Karnataka Land Reforms 2020</h3>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            The Karnataka Land Reforms (Amendment) Act, 2020 has removed the restrictions on non-agriculturists buying farmland. <strong className="text-slate-900">Anyone (Indian Citizen/NRI) can now legally own agricultural land</strong> in Karnataka with full rights.
                        </p>
                        <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-4">
                            <AlertTriangle className="h-6 w-6 text-blue-600 shrink-0" />
                            <p className="text-sm text-blue-800">
                                <span className="font-bold">Note on Income:</span> While anyone can own the land, agricultural income is tax-free under Section 10(1) of the Income Tax Act.
                            </p>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Downloadables */}
            <SectionWrapper className="bg-slate-100">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Due Diligence</h2>
                    <h3 className="text-3xl font-bold font-heading text-slate-900">Verify Before You Buy</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Sample RTC (Pahani)", desc: "The foundational record of rights for ownership proof." },
                        { title: "Sample EC (30 Yrs)", desc: "Proof that the land is free from any legal or monetary dues." },
                        { title: "Legal Opinion Format", desc: "Standard preliminary legal vetting report structure." }
                    ].map((doc, i) => (
                        <div key={i} className="bg-white p-8 rounded-3xl text-center hover:shadow-lg transition-all cursor-pointer group">
                            <div className="mx-auto h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-6">
                                <FileText className="h-8 w-8" />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">{doc.title}</h4>
                            <p className="text-slate-500 text-sm mb-6">{doc.desc}</p>
                            <button className="flex items-center justify-center gap-2 w-full py-3 border border-slate-200 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-slate-900 hover:text-white transition-all">
                                <Download className="h-4 w-4" /> Download
                            </button>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
