"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Book, CheckCircle, AlertTriangle, FileText } from "lucide-react";

export default function LegalGuidePage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">SIRE India Intelligence</span>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        The 2026 Wealth Report
                    </h1>
                    <p className="text-white/70 max-w-3xl mx-auto font-light leading-relaxed text-lg">
                        A definitive guide for HNIs on decoding the 2020 Karnataka Land Reforms, Tax Implications, and the economics of Managed Farmland.
                    </p>
                </div>
            </section>

            {/* Executive Summary */}
            <SectionWrapper className="bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-lg prose-slate max-w-none">
                        <h3 className="font-heading font-bold text-3xl mb-6">Executive Summary</h3>
                        <p className="font-light text-xl leading-relaxed text-slate-600 mb-8">
                            For decades, agricultural land in Karnataka was a closed asset class, accessible only to those with farming lineage. The <strong>Karnataka Land Reforms (Amendment) Act, 2020</strong> shattered this glass ceiling, democratizing access to what is arguably the most stable asset class in Indian history.
                        </p>

                        <div className="bg-slate-50 border-l-4 border-primary p-8 my-10 not-prose rounded-r-2xl">
                            <h4 className="text-lg font-bold text-slate-900 mb-2">Key Regulatory Change</h4>
                            <p className="text-slate-600">
                                Section 79 A & B, which restricted non-agriculturists and those with non-agri income above ₹25L from buying farmland, has been <strong>completely repealed</strong>. Any Indian citizen (including NRIs) can now legally own agricultural land in Karnataka.
                            </p>
                        </div>

                        <h3 className="font-heading font-bold text-3xl mb-6">Why Farmland? Why Now?</h3>
                        <p>
                            While urban real estate saturation and gold price volatility pose risks, managed farmland offers a unique "Triple-Layer" return profile that is uncorrelated with the stock market.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10 not-prose">
                            {[
                                { title: "Inflation Hedge", desc: "Land values have historically outpaced inflation by 2-3%." },
                                { title: "Tax Efficiency", desc: "Agricultural income is 100% tax-exempt in India." },
                                { title: "Biological Growth", desc: "Unlike gold, trees grow physically, compounding value biologically." },
                                { title: "Limited Supply", desc: "They aren't making any more land." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <CheckCircle className="h-6 w-6 text-emerald-500 shrink-0" />
                                    <div>
                                        <h5 className="font-bold text-slate-900">{item.title}</h5>
                                        <p className="text-sm text-slate-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h3 className="font-heading font-bold text-3xl mb-6">The Risks (And How We Mitigate Them)</h3>
                        <p>
                            Open land is vulnerable. Encroachment, lack of water, and poor soil health are real risks. This is where the <strong>"Managed"</strong> model transforms the asset.
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA */}
            <div className="bg-slate-900 py-20 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-white font-heading mb-6">Get the Full 40-Page Report</h2>
                    <p className="text-white/60 mb-8 max-w-xl mx-auto">
                        Includes detailed ROI calculations, legal checklists, and district-wise appreciation potential.
                    </p>
                    <button className="bg-primary text-white font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
                        <FileText className="h-4 w-4" /> Download PDF
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
