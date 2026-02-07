"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { UserCheck, Droplets, Scissors, Sprout, ShieldCheck, Sun, HelpCircle } from "lucide-react";
import { BorderTrail } from "@/components/ui/border-trail";



export default function ManagedServicesPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-32 bg-emerald-950 text-white overflow-hidden relative rounded-b-[3rem] shadow-sm z-10">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        We Do The Work. <br />
                        <span className="text-emerald-400 italic font-serif">You Own The Asset.</span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
                        Professional agronomy meets 5-star hospitality. We handle everything from soil testing to security, so you can enjoy the harvest without the headache.
                    </p>
                </div>
            </section>

            {/* Core Services - Floating Bridge */}
            <SectionWrapper variant="default" overlap={true} className="-mt-20 relative z-20 p-0 bg-transparent">
                <div className="bg-white rounded-[2rem] shadow-xl p-10 border border-slate-100">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Operations Center</h2>
                        <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">End-to-End Management</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                title: "Soil & Prep",
                                icon: <Sprout className="h-8 w-8 text-amber-600" />,
                                desc: "Deep soil testing, pH balancing, and organic enrichment before planting."
                            },
                            {
                                title: "Smart Water",
                                icon: <Droplets className="h-8 w-8 text-blue-500" />,
                                desc: "Drip irrigation design, borewell management, and rainwater harvesting structures."
                            },
                            {
                                title: "Plantation Care",
                                icon: <Scissors className="h-8 w-8 text-emerald-600" />,
                                desc: "Scientific pruning, de-weeding, and nutrient management by expert agronomists."
                            },
                            {
                                title: "24/7 Security",
                                icon: <ShieldCheck className="h-8 w-8 text-slate-800" />,
                                desc: "Perimeter fencing, gate supervision, and CCTV monitoring of the estate."
                            }
                        ].map((service, i) => (
                            <div key={i} className="relative overflow-hidden p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                                <BorderTrail
                                    className="stroke-emerald-500/50"
                                    size={35}
                                    rx="32"
                                    transition={{ duration: 6, delay: i * 1, repeat: Infinity, ease: "linear" }}
                                />
                                <div className="relative z-10 h-16 w-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                    {service.icon}
                                </div>
                                <h4 className="relative z-10 text-xl font-bold mb-3 font-heading">{service.title}</h4>
                                <p className="relative z-10 text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Lifestyle Section */}
            <SectionWrapper variant="dark" rounded="top" overlap={true} className="pb-32">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2000&auto=format&fit=crop"
                        className="h-full w-full object-cover"
                        alt="Farm Lifestyle"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 pt-20">
                    <div className="max-w-xl">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">The Lifestyle</span>
                        <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Your Private Sanctuary.</h2>
                        <p className="text-lg text-white/80 font-light leading-relaxed mb-8">
                            A farm is not just an investment; it's a legacy. Enjoy weekend retreats in your own eco-habitat. Walking trails, fruit picking, and star-gazing included.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
                                <Sun className="h-4 w-4 text-primary" />
                                <span className="text-sm font-bold">Wellness Retreat</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20">
                                <UserCheck className="h-4 w-4 text-primary" />
                                <span className="text-sm font-bold">Community Events</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* FAQ Section */}
            <SectionWrapper variant="light" rounded="top" overlap={true} className="-mt-20 pt-32">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Common Questions</h2>
                        <h3 className="text-3xl font-bold font-heading text-slate-900">Investor FAQ</h3>
                    </div>

                    <div className="space-y-4">
                        {[
                            { q: "Can non-farmers buy agricultural land in Karnataka?", a: "Yes. As per the 2020 Amendment to the Karnataka Land Reforms Act, any Indian citizen, institution, or trust can now purchase agricultural land." },
                            { q: "Is the agricultural income really tax-free?", a: "Yes. Under Section 10(1) of the Income Tax Act, 1961, agricultural income is completely exempt from tax in India." },
                            { q: "Can I build a farmhouse on my plot?", a: "Yes. You are allowed to build a farm structure (farmhouse) up to a certain percentage of the land area as per local panchayat norms." },
                            { q: "Who manages the labor and harvesting?", a: "SIRE INDIA INFRA TECH handles all labor recruitment, management, and harvesting operations. You receive regular updates via the dashboard." },
                            { q: "What is the exit strategy?", a: "Land appreciates naturally. You can sell the land at any time (secondary market). We also offer buy-back options on specific mature projects." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200">
                                <h4 className="flex items-center gap-3 font-bold text-lg text-slate-900 mb-2">
                                    <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                                    {faq.q}
                                </h4>
                                <p className="text-slate-600 pl-8 leading-relaxed text-sm">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <h4 className="font-bold text-slate-900 mb-4">Still have questions?</h4>
                        <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-primary transition-colors">
                            Speak to an Advisor
                        </button>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
