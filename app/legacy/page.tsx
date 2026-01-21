"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock, SectionHeader } from "@/components/ui/layout-primitives";
import { Briefcase, Hammer, Ruler, ShieldAlert, Waves, Users } from "lucide-react";

export default function LegacyPage() {
    return (
        <PageRoot>
            <Navbar />

            {/* Hero */}
            <HeroBlock
                title={
                    <>
                        Built on <br />
                        <span className="text-orange-600 block mt-2">Concrete.</span>
                    </>
                }
                subtitle="Before we managed forests, we built cities. 20 years of civil infrastructure excellence, now channeled into agricultural asset creation."
                className="bg-black text-white"
            />

            {/* Genesis Story */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2000&auto=format&fit=crop"
                            alt="Construction Site"
                            className="rounded-[2.5rem] shadow-2xl w-full"
                        />
                    </div>
                    <div>
                        <SectionHeader
                            title="From Concrete to Canopy."
                            subtitle="The Genesis of SIRE India"
                        />
                        <div className="space-y-6 text-neutral-500 text-lg leading-relaxed font-light mt-8">
                            <p>
                                SIRE India began as a Tier-1 infrastructure contracting firm. We have executed over <strong>200+ km of national highways</strong>, massive irrigation canals, and industrial layouts.
                            </p>
                            <p>
                                We realized that the same engineering discipline used to build highways—precision, soil mechanics, and water engineering—was missing in the farmland sector. We pivoted to apply our <strong>civil engineering DNA</strong> to biological asset management.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="p-6 bg-neutral-50 rounded-xl text-center">
                                <Hammer className="h-8 w-8 text-orange-600 mb-2 mx-auto" />
                                <p className="font-bold text-2xl text-black">20 Years</p>
                                <p className="text-xs text-neutral-400 uppercase tracking-widest">Civil Excellence</p>
                            </div>
                            <div className="p-6 bg-neutral-50 rounded-xl text-center">
                                <Briefcase className="h-8 w-8 text-orange-600 mb-2 mx-auto" />
                                <p className="font-bold text-2xl text-black">₹500 Cr+</p>
                                <p className="text-xs text-neutral-400 uppercase tracking-widest">Projects Delivered</p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionBlock>

            {/* The Engineering Advantage (Pillars) */}
            <SectionBlock id="advantage">
                <SectionHeader title="The Engineered Estate" subtitle="Applying civil engineering rigor to agriculture." />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: <Waves className="h-6 w-6" />, title: "Hydro-Engineering", desc: "Scientific water catchment and pressurized irrigation systems." },
                        { icon: <Ruler className="h-6 w-6" />, title: "Precision Surveying", desc: "DGPS and Drone-based contour mapping for optimal planting." },
                        { icon: <ShieldAlert className="h-6 w-6" />, title: "Biosecurity Layer", desc: "Military-grade solar fencing and subterranean wildlife barriers." },
                        { icon: <Hammer className="h-6 w-6" />, title: "Civil Integration", desc: "All-weather internal roads and concrete drainage as standard." }
                    ].map((item, i) => (
                        <div key={i} className="bg-neutral-50 p-8 rounded-[2rem] border border-neutral-100 hover:bg-white hover:shadow-lg transition-all text-center">
                            <div className="h-12 w-12 bg-white flex items-center justify-center rounded-xl text-orange-600 mb-6 mx-auto shadow-sm">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-bold mb-3 text-black">{item.title}</h3>
                            <p className="text-neutral-500 text-sm font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            {/* Leadership */}
            <SectionBlock id="leadership">
                <SectionHeader title="The Architects" subtitle="Led by veterans in infrastructure and agronomy." />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            name: "Raja Reddy",
                            role: "Managing Director",
                            desc: "Civil Engineer with 22 years of experience in mega-infrastructure projects.",
                            image: "/assets/images/user-upload-wood.png" // User uploaded image
                        },
                        {
                            name: "Lohith Reddy",
                            role: "Chief Agronomist",
                            desc: "PhD in Forestry, specializing in Sandalwood heartwood induction."
                        },
                        {
                            name: "Vinay Reddy",
                            role: "Legal Counsel",
                            desc: "Expert in Karnataka Land Revenue Act and agricultural conveyancing."
                        }
                    ].map((leader, i) => (
                        <div key={i} className="bg-neutral-50 p-10 rounded-[2.5rem] border border-neutral-100 hover:bg-white hover:shadow-xl transition-all text-center group">
                            <div className="w-32 h-32 mx-auto bg-white rounded-full mb-8 overflow-hidden flex items-center justify-center border-4 border-white shadow-sm ring-1 ring-neutral-100">
                                {leader.image ? (
                                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                                ) : (
                                    <Users className="h-10 w-10 text-neutral-300" />
                                )}
                            </div>
                            <h4 className="text-2xl font-bold text-black mb-2">{leader.name}</h4>
                            <p className="text-orange-600 text-xs font-bold uppercase tracking-widest mb-6">{leader.role}</p>
                            <p className="text-neutral-500 font-light leading-relaxed">{leader.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionBlock>

            {/* Certificate/Awards Strip */}
            <div className="py-16 bg-black overflow-hidden">
                <div className="container mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8">
                    {["ISO 9001:2015", "CREDAI Member", "Karnataka Govt Contractor Class I", "Organic Certified"].map((cert, i) => (
                        <span key={i} className="text-neutral-500 font-bold uppercase tracking-widest text-xs md:text-sm hover:text-white transition-colors cursor-default">
                            {cert}
                        </span>
                    ))}
                </div>
            </div>

            <Footer />
        </PageRoot>
    );
}
