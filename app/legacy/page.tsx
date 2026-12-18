"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
    Droplets,
    Scan,
    ShieldCheck,
    Route,
    Sprout,
    Briefcase,
    UserRound
} from "lucide-react";

export default function LegacyPage() {
    const technicalFeatures = [
        {
            icon: <Droplets className="w-8 h-8 text-blue-500" />,
            title: "Hydro-Engineering",
            desc: "Scientific water catchment and pressurized irrigation systems."
        },
        {
            icon: <Scan className="w-8 h-8 text-amber-500" />,
            title: "Precision Surveying",
            desc: "DGPS and Drone-based contour mapping for optimal planting."
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
            title: "Biosecurity Layer",
            desc: "Military-grade solar fencing and subterranean wildlife barriers."
        },
        {
            icon: <Route className="w-8 h-8 text-stone-500" />,
            title: "Civil Integration",
            desc: "All-weather internal roads and concrete drainage as standard."
        },
    ];

    // Leadership — managing director first, then directors, then advisors.
    const team: { name: string; role: string; desc?: string; icon: React.ReactNode }[] = [
        {
            name: "Raja Reddy Sanna Madugala",
            role: "Managing Director",
            desc: "6 Years experience in Civil works and Farm land Developments.",
            icon: <Briefcase className="w-10 h-10 text-stone-700" />
        },
        {
            name: "Ranganatha R",
            role: "Director",
            icon: <UserRound className="w-10 h-10 text-stone-700" />
        },
        {
            name: "Santhosh Reddy KL",
            role: "Director",
            icon: <UserRound className="w-10 h-10 text-stone-700" />
        },
        {
            name: "Varshitha Reddy S",
            role: "Director",
            icon: <UserRound className="w-10 h-10 text-stone-700" />
        },
        {
            name: "Prajwal MB Gowda",
            role: "Sandalwood Agronomist & Consultant",
            desc: "MSc Botany. Expert in plantation management.",
            icon: <Sprout className="w-10 h-10 text-green-700" />
        },
    ];

    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />

            <section className="pt-32 pb-24 px-4 md:px-8">
                <div className="container mx-auto max-w-6xl">

                    {/* 1. Origin Story Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-3 py-1 bg-stone-200 text-stone-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
                                The Genesis of SIRE INDIA INFRA TECH
                            </span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-stone-900 leading-tight">
                                From Concrete <br />to <span className="text-amber-600">Canopy.</span>
                            </h1>
                            <div className="space-y-6 text-xl text-stone-600 leading-relaxed font-light">
                                <p>
                                    SIRE INDIA INFRA TECH began as a Tier-1 infrastructure contracting firm. We have executed over <strong className="text-stone-900 font-semibold">200+ km</strong> of national highways, massive irrigation canals, and industrial layouts.
                                </p>
                                <p>
                                    We realized that the same engineering discipline used to build highways—precision, soil mechanics, and water engineering—was missing in the farmland sector.
                                </p>
                                <p className="font-medium text-stone-800">
                                    We pivoted to apply our civil engineering DNA to biological asset management.
                                </p>
                            </div>

                            {/* Stats */}
                            <div className="flex gap-12 mt-12 pt-8 border-t border-stone-200">
                                <div>
                                    <h4 className="text-4xl font-bold text-stone-900">20+</h4>
                                    <span className="text-sm font-semibold uppercase tracking-wider text-stone-500">Years Civil Excellence</span>
                                </div>
                                <div>
                                    <h4 className="text-4xl font-bold text-stone-900">₹500 <span className="text-2xl">Cr+</span></h4>
                                    <span className="text-sm font-semibold uppercase tracking-wider text-stone-500">Projects Delivered</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side Visual/Abstract */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative h-[600px] w-full bg-stone-200 rounded-[2.5rem] overflow-hidden shadow-2xl"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop"
                                alt="Civil Engineering Meets Nature"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent flex items-end p-10">
                                <p className="text-white font-medium text-2xl max-w-xs">&ldquo;Engineering Precision. Biological Growth.&rdquo;</p>
                            </div>
                        </motion.div>
                    </div>


                    {/* 2. The Engineered Estate */}
                    <div className="mb-32">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl font-bold text-stone-900 mb-4">The Engineered Estate</h2>
                            <p className="text-stone-500 text-xl font-light">Applying civil engineering rigor to agriculture.</p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {technicalFeatures.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="mb-6 bg-stone-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                                        {feature.icon}
                                    </div>
                                    <h4 className="font-bold text-xl text-stone-900 mb-2">{feature.title}</h4>
                                    <p className="text-stone-600 text-base leading-relaxed">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* 3. The Architects (Team) */}
                    <div id="leadership" className="max-w-6xl mx-auto scroll-mt-28">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl font-bold text-stone-900 mb-4">The Architects</h2>
                            <p className="text-stone-500 text-xl font-light">Led by veterans in infrastructure and agronomy.</p>
                        </motion.div>

                        <div className="flex flex-wrap justify-center gap-6">
                            {team.map((member, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-[2rem] p-8 text-center border border-stone-100 shadow-sm relative overflow-hidden group hover:border-amber-200 transition-colors"
                                >
                                    <div className="absolute top-0 left-0 w-full h-1 bg-stone-100 group-hover:bg-amber-500 transition-colors"></div>
                                    <div className="mx-auto mb-6 bg-stone-50 w-24 h-24 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                        {member.icon}
                                    </div>
                                    <h4 className="text-xl font-bold text-stone-900 mb-1">{member.name}</h4>
                                    <span className="text-amber-600 font-bold text-[10px] uppercase tracking-widest mb-4 block">{member.role}</span>
                                    {member.desc && <p className="text-stone-500 text-sm leading-relaxed">{member.desc}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            <Footer />
        </main>
    );
}
