"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Building2, ShieldCheck, Map, CheckCircle2 } from "lucide-react";

export default function ResidentialPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-100">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-200 to-slate-100" />
                <img
                    src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply"
                    alt="Urban Layout"
                />

                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px] bg-blue-100 px-4 py-2 rounded-full border border-blue-200">
                            Asset Class: Residential
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading text-slate-900 mt-8 mb-6 leading-tight">
                            Smart Urban Living. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Growth Corridors.</span>
                        </h1>
                        <p className="text-xl text-slate-600 font-light leading-relaxed mb-10 max-w-2xl">
                            Premium plotted developments at the edge of the city’s expansion. Fully DC Converted, RERA Registered, and ready for construction.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-blue-900 hover:bg-slate-900 text-white font-bold uppercase tracking-widest text-[10px] px-10 py-5 rounded-full transition-all shadow-lg">
                                Check Availability
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table: Agri vs Residential */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-blue-600 mb-6">The Legal Framework</h2>
                        <h3 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-6">Why DC Conversion Matters</h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Unlike farmland, these plots are legally converted for non-agricultural use (Residential Purpose). This ensures you get a Form-15 (E-Khata) and can secure bank loans for construction.
                        </p>
                        <div className="space-y-4">
                            {["RERA Registered Projects", "BMRDA / NPA Approved", "Underground Cabling", "STP & WTP Installed"].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-blue-600 h-5 w-5" />
                                    <span className="font-bold text-slate-900">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200">
                        <h4 className="font-bold text-xl mb-6">Plot Configurations</h4>
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center group cursor-pointer hover:border-blue-500 transition-colors">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Regular</p>
                                    <p className="text-2xl font-bold font-heading">30' x 40'</p>
                                </div>
                                <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Map className="h-5 w-5" />
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center group cursor-pointer hover:border-blue-500 transition-colors">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Large</p>
                                    <p className="text-2xl font-bold font-heading">40' x 60'</p>
                                </div>
                                <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Map className="h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Amenities */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-blue-400 mb-4">Community Living</h2>
                        <h3 className="text-3xl md:text-5xl font-bold font-heading">Clubhouse Culture</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: "Smart Security", icon: <ShieldCheck className="h-6 w-6" /> },
                            { title: "Co-Working Spaces", icon: <Building2 className="h-6 w-6" /> },
                            { title: "Sports Arena", icon: <CheckCircle2 className="h-6 w-6" /> },
                            { title: "Organic Gardens", icon: <CheckCircle2 className="h-6 w-6" /> }
                        ].map((amenity, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors text-center">
                                <div className="flex justify-center mb-4 text-blue-400">{amenity.icon}</div>
                                <p className="font-bold">{amenity.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
