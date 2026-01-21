"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Briefcase, TrendingUp, Users, Award, Hammer, Ruler, ShieldAlert, Waves } from "lucide-react";

export default function LegacyPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Built on <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200 font-serif italic">
                            Concrete.
                        </span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
                        Before we managed forests, we built cities. 20 years of civil infrastructure excellence, now channeled into agricultural asset creation.
                    </p>
                </div>
            </section>

            {/* Genesis Story */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -left-4 -top-4 w-24 h-24 bg-primary/10 rounded-full z-0" />
                        <img
                            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2000&auto=format&fit=crop"
                            alt="Construction Site"
                            className="rounded-[2.5rem] shadow-2xl relative z-10"
                        />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">The Genesis</h2>
                        <h3 className="text-3xl font-bold font-heading mb-6">From Concrete to Canopy.</h3>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            SIRE India began as a Tier-1 infrastructure contracting firm. We have executed over <strong>200+ km of national highways</strong>, massive irrigation canals, and industrial layouts.
                        </p>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            We realized that the same engineering discipline used to build highways—precision, soil mechanics, and water engineering—was missing in the farmland sector. We pivoted to apply our <strong>civil engineering DNA</strong> to biological asset management.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-slate-50 rounded-xl">
                                <Hammer className="h-6 w-6 text-primary mb-2" />
                                <p className="font-bold text-lg">20 Years</p>
                                <p className="text-xs text-slate-500 uppercase">Civil Excellence</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl">
                                <Briefcase className="h-6 w-6 text-primary mb-2" />
                                <p className="font-bold text-lg">₹500 Cr+</p>
                                <p className="text-xs text-slate-500 uppercase">Projects Delivered</p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* The Engineering Advantage (Pillars) */}
            <section id="advantage" className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">The Advantage</h2>
                        <p className="text-3xl md:text-5xl font-bold font-heading text-slate-900 tracking-tight">The Engineered Estate</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: <Waves className="h-6 w-6" />, title: "Hydro-Engineering", desc: "Scientific water catchment and pressurized irrigation systems." },
                            { icon: <Ruler className="h-6 w-6" />, title: "Precision Surveying", desc: "DGPS and Drone-based contour mapping for optimal planting." },
                            { icon: <ShieldAlert className="h-6 w-6" />, title: "Biosecurity Layer", desc: "Military-grade solar fencing and subterranean wildlife barriers." },
                            { icon: <Hammer className="h-6 w-6" />, title: "Civil Integration", desc: "All-weather internal roads and concrete drainage as standard." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-black transition-colors group">
                                <div className="h-12 w-12 bg-slate-50 flex items-center justify-center rounded-xl text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold mb-3 font-heading">{item.title}</h3>
                                <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section id="leadership" className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Leadership</h2>
                        <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">The Architects</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Rajesh Gowda", role: "Managing Director", desc: "Civil Engineer with 22 years of experience in mega-infrastructure projects." },
                            { name: "Dr. Arun Kumar", role: "Chief Agronomist", desc: "PhD in Forestry, specializing in Sandalwood heartwood induction." },
                            { name: "Vinay Reddy", role: "Legal Counsel", desc: "Expert in Karnataka Land Revenue Act and agricultural conveyancing." }
                        ].map((leader, i) => (
                            <div key={i} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all text-center group">
                                <div className="w-24 h-24 mx-auto bg-white rounded-full mb-6 overflow-hidden flex items-center justify-center border border-slate-200">
                                    <Users className="h-8 w-8 text-primary/40" />
                                </div>
                                <h4 className="text-xl font-bold font-heading mb-1">{leader.name}</h4>
                                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">{leader.role}</p>
                                <p className="text-slate-500 text-sm leading-relaxed">{leader.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certificate/Awards Strip */}
            <div className="py-12 bg-primary overflow-hidden">
                <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-8 opacity-80 mix-blend-multiply">
                    {/* Just text representations for now as placeholders for logos */}
                    <span className="text-white font-heading text-2xl font-bold">ISO 9001:2015</span>
                    <span className="text-white font-heading text-2xl font-bold">CREDAI Member</span>
                    <span className="text-white font-heading text-2xl font-bold">Karnataka Govt Contractor Class I</span>
                    <span className="text-white font-heading text-2xl font-bold">Organic Certified</span>
                </div>
            </div>

            <Footer />
        </main>
    );
}
