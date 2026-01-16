"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Gavel, CheckCircle2, AlertCircle, FileText } from "lucide-react";

export default function LegalGuidePage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Content Header */}
            <section className="pt-40 pb-20 border-b border-slate-100">
                <div className="container mx-auto px-6 max-w-4xl text-center">
                    <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] block mb-6 px-4 py-1.5 bg-primary/5 rounded-full inline-block">
                        Legal & Regulatory | Whitepaper
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 tracking-tight">
                        The Ultimate Guide to <br />Sandalwood Legality in India.
                    </h1>
                    <p className="text-xl text-slate-500 font-light leading-relaxed">
                        Demystifying the Forest Acts of Karnataka and Tamil Nadu for institutional and private investors.
                    </p>
                </div>
            </section>

            <SectionWrapper>
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="prose prose-slate lg:prose-xl font-light leading-relaxed">
                        <div className="flex items-start gap-8 bg-slate-50 p-10 rounded-[2rem] border border-slate-100 mb-16">
                            <AlertCircle className="h-8 w-8 text-primary shrink-0 mt-1" />
                            <div>
                                <h2 className="text-xl font-bold font-heading text-slate-900 mb-4 mt-0">Why Legality Matters</h2>
                                <p className="mb-0 text-slate-600">
                                    For decades, the cultivation of Sandalwood (Santalum album) was shrouded in legal ambiguity, deterring honest investors. The shadow of the &quot;Government Monopoly&quot; loomed large. Today, that has changed.
                                </p>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">The Historical Context</h2>
                        <p className="mb-10 text-slate-600">
                            Prior to 2001/2002, the &quot;Forest Act&quot; in states like Karnataka stipulated that every sandalwood tree, even those growing on private land, was the exclusive property of the State Government. This policy disincentivized planting and led to the depletion of India’s sandalwood reserves.
                        </p>

                        <div className="bg-slate-900 text-white p-12 rounded-[2.5rem] mb-16 relative overflow-hidden">
                            <Gavel className="absolute -right-8 -bottom-8 h-48 w-48 text-white/10 opacity-20" />
                            <h3 className="text-2xl font-bold font-heading mb-4 relative z-10 text-primary">The Liberation (2001/2002 Amendments)</h3>
                            <p className="font-light text-white/80 relative z-10 mb-8">
                                Recognizing the crisis, the governments of Karnataka and Tamil Nadu amended their respective Forest Acts. The pivotal change was the restoration of ownership rights to the landowner.
                            </p>
                            <div className="flex items-center gap-3 relative z-10 bg-white/10 px-6 py-4 rounded-xl border border-white/10">
                                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                                <span className="text-sm font-bold tracking-wide">RESULT: You are the 100% legal owner of trees grown on your titled land.</span>
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold font-heading text-slate-900 mb-8">The Regulatory Workflow</h2>
                        <p className="text-slate-600 mb-10 italic">
                            While ownership is free, the process is regulated to prevent smuggling. Here is how SIRE manages compliance for you:
                        </p>

                        <div className="space-y-12 mb-20">
                            {[
                                { step: "01", title: "Declaration", desc: "Upon planting, SIRE declares the plantation stock to the District Forest Officer (DFO), creating a legal trail." },
                                { step: "02", title: "Digital Tracking", desc: "As trees mature, they are enumerated. SIRE utilizes geo-tagging to ensure individual tree traceability." },
                                { step: "03", title: "Harvesting Permission", min: "approx. 15 years", desc: "When trees are ready, SIRE applies for 'Felling Permission' on your behalf to the regulatory authorities." },
                                { step: "04", title: "The Auction Process", desc: "Wood is transported under a Transit Permit to a govt-designated depot. Proceeds (minus govt royalty) are remitted transparently." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-10">
                                    <div className="text-5xl font-bold font-heading text-primary/10 select-none">{item.step}</div>
                                    <div>
                                        <h4 className="text-xl font-bold font-heading mb-3">{item.title}</h4>
                                        <p className="text-slate-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-10 border border-slate-200 rounded-3xl bg-slate-50 text-center">
                            <FileText className="h-10 w-10 text-primary mx-auto mb-6" />
                            <h3 className="text-2xl font-bold font-heading mb-4">Conclusion</h3>
                            <p className="text-slate-600 font-light mb-8 italic">
                                &quot;Sandalwood farming is legal, encouraged by the state, and highly lucrative. The complexity lies only in the compliance—a burden that SIRE fully shoulders for its investors.&quot;
                            </p>
                            <button className="bg-slate-900 text-white font-bold uppercase tracking-widest text-[10px] px-12 py-5 rounded-full hover:scale-105 transition-transform">
                                Download Full Legal Act (PDF)
                            </button>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
