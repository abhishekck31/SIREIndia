"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Map } from "lucide-react";

export const MasterPlan = () => {
    return (
        <section className="py-24 bg-stone-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Text Content */}
                    <div className="lg:w-1/3 space-y-8">
                        <div>
                            <span className="text-amber-600 font-bold tracking-wider uppercase text-sm block mb-2">Transparency</span>
                            <h2 className="text-4xl font-bold text-stone-900 mb-4">Location & Master Plan</h2>
                            <p className="text-stone-600 leading-relaxed">
                                Strategically located with clear zoning, road access, and optimal soil conditions for Sandalwood cultivation.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                                <MapPin className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-stone-900">Project Name</h4>
                                    <p className="text-stone-600">Sire Gandha Vana</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                                <Navigation className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-stone-900">Address</h4>
                                    <p className="text-stone-600 text-sm">
                                        Tippapura (V), ID Halli (H),<br />
                                        Madhugiri (T), Tumakuru (D)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                            <h4 className="font-bold text-amber-900 mb-2">Why this location?</h4>
                            <ul className="space-y-2 text-sm text-amber-800/80">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Red soil perfect for Sandalwood root systems
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Optimal climatic conditions for heartwood formation
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Excellent road connectivity to Bangalore
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Master Plan Visual */}
                    <div className="lg:w-2/3">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border border-stone-200 group">
                            {/* Placeholder for Master Plan Image */}
                            <div className="aspect-[16/9] bg-stone-200 w-full relative overflow-hidden">
                                <img
                                    src="/siregandhavana.png"
                                    alt="Master Plan Layout"
                                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                                    <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full flex items-center gap-2 shadow-lg">
                                        <Map className="w-5 h-5 text-stone-700" />
                                        <span className="font-bold text-stone-800">View Master Layout</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-white flex justify-between items-center">
                                <div className="flex gap-4">
                                    <span className="flex items-center gap-2 text-sm text-stone-500">
                                        <span className="w-3 h-3 bg-green-500 rounded-sm"></span> Available
                                    </span>
                                    <span className="flex items-center gap-2 text-sm text-stone-500">
                                        <span className="w-3 h-3 bg-red-500 rounded-sm"></span> Sold Out
                                    </span>
                                </div>
                                <span className="text-xs text-stone-400">
                                    *Indicative layout
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
