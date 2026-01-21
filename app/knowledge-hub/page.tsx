"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { FileText, Download, TrendingUp, BookOpen } from "lucide-react";
import Link from "next/link";

export default function KnowledgeHubPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Market Intelligence</span>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        The Investor's <br />
                        <span className="text-primary italic font-serif">Playbook.</span>
                    </h1>
                </div>
            </section>

            {/* Main Content */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Featured Report - Takes up 2 cols */}
                    <Link href="/knowledge-hub/legal-guide" className="lg:col-span-2 group">
                        <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 aspect-[16/9] lg:aspect-[2/1] mb-6 border border-slate-800">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute bottom-0 left-0 p-8 md:p-12">
                                <span className="bg-primary text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Featured Report</span>
                                <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">The 2026 Wealth Report: Farmland vs Gold</h2>
                                <p className="text-white/70 max-w-xl">Deep dive into historical asset performance and why managed farmland is the new gold standard for Indian HNIs.</p>
                            </div>
                        </div>
                    </Link>

                    {/* Sidebar Resources */}
                    <div className="space-y-6">
                        {[
                            { title: "Sandalwood Market Outlook 2025", type: "PDF Report", size: "2.4 MB" },
                            { title: "Karnataka Land Reforms Act 2020", type: "Legal Doc", size: "1.1 MB" },
                            { title: "Intercropping Economics", type: "Whitepaper", size: "3.2 MB" },
                            { title: "Water Security in Gauribidanur", type: "Technical Study", size: "4.5 MB" }
                        ].map((doc, i) => (
                            <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-black transition-colors cursor-pointer flex justify-between items-center group">
                                <div>
                                    <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{doc.title}</h4>
                                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{doc.type} • {doc.size}</p>
                                </div>
                                <Download className="h-5 w-5 text-slate-300 group-hover:text-primary transition-colors" />
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Articles Grid */}
            <SectionWrapper className="bg-slate-50">
                <h3 className="text-3xl font-bold font-heading text-slate-900 mb-12">Latest Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Why Soil pH Matters More Than You Think", desc: "The science behind our soil correction protocols." },
                        { title: "The Red Sandalwood Shortage", desc: "Global supply chain analysis of Pterocarpus santalinus." },
                        { title: "Tax-Free Wealth Creation", desc: "Understanding Section 10(1) for salaried professionals." }
                    ].map((article, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:shadow-xl transition-all group cursor-pointer">
                            <BookOpen className="h-8 w-8 text-primary mb-6 group-hover:scale-110 transition-transform" />
                            <h4 className="text-xl font-bold font-heading text-slate-900 mb-4">{article.title}</h4>
                            <p className="text-slate-500 text-sm leading-relaxed mb-6">{article.desc}</p>
                            <span className="text-primary text-xs font-bold uppercase tracking-widest group-hover:underline">Read Article</span>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
