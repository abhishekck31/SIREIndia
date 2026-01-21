"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock, SectionHeader } from "@/components/ui/layout-primitives";
import { Building2, ShieldCheck, Map, CheckCircle2 } from "lucide-react";

export default function ResidentialPage() {
    return (
        <PageRoot>
            <Navbar />

            {/* Hero */}
            <HeroBlock
                title={
                    <>
                        Smart Urban <br />
                        <span className="text-orange-600 block mt-2">Living.</span>
                    </>
                }
                subtitle="Premium plotted developments at the edge of the city’s expansion. Fully DC Converted, RERA Registered, and ready for construction."
                background="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop"
            >
                <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-widest text-xs px-10 py-5 rounded-full transition-all shadow-lg">
                    Check Availability
                </button>
            </HeroBlock>

            {/* Comparison Table: Agri vs Residential */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <SectionHeader
                            title="Why DC Conversion Matters"
                            subtitle="The Legal Framework for Secure Ownership"
                        />
                        <p className="text-neutral-500 text-lg leading-relaxed mb-8">
                            Unlike farmland, these plots are legally converted for non-agricultural use (Residential Purpose). This ensures you get a Form-15 (E-Khata) and can secure bank loans for construction.
                        </p>
                        <div className="space-y-4">
                            {["RERA Registered Projects", "BMRDA / NPA Approved", "Underground Cabling", "STP & WTP Installed"].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-orange-600 h-5 w-5" />
                                    <span className="font-bold text-black">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100">
                        <h4 className="font-bold text-xl mb-6 text-black">Plot Configurations</h4>
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex justify-between items-center group cursor-pointer hover:border-orange-500 transition-colors">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Regular</p>
                                    <p className="text-2xl font-bold font-heading text-black">30' x 40'</p>
                                </div>
                                <div className="h-10 w-10 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                                    <Map className="h-5 w-5" />
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex justify-between items-center group cursor-pointer hover:border-orange-500 transition-colors">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Large</p>
                                    <p className="text-2xl font-bold font-heading text-black">40' x 60'</p>
                                </div>
                                <div className="h-10 w-10 bg-neutral-100 rounded-full flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                                    <Map className="h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionBlock>

            {/* Amenities */}
            <SectionBlock>
                <SectionHeader title="Community Living" subtitle="Clubhouse Culture & Smart Infrastructure" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: "Smart Security", icon: <ShieldCheck className="h-6 w-6" /> },
                        { title: "Co-Working Spaces", icon: <Building2 className="h-6 w-6" /> },
                        { title: "Sports Arena", icon: <CheckCircle2 className="h-6 w-6" /> },
                        { title: "Organic Gardens", icon: <CheckCircle2 className="h-6 w-6" /> }
                    ].map((amenity, i) => (
                        <div key={i} className="bg-neutral-50 border border-neutral-100 p-8 rounded-[2rem] hover:bg-white hover:shadow-md transition-all text-center">
                            <div className="flex justify-center mb-4 text-orange-600">{amenity.icon}</div>
                            <p className="font-bold text-black">{amenity.title}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            <Footer />
        </PageRoot>
    );
}
