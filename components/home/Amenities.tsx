"use client";

import { motion } from "framer-motion";
import {
    Tent, PersonStanding, Users, Castle, Utensils, Dice5,
    Flame, CloudRain, Bird, Bike, Target, ShieldCheck,
    Fingerprint, Droplets, Zap, Sprout, Tractor, TrendingUp
} from "lucide-react";

export const AmenitiesAndHighlights = () => {

    const amenities = [
        { icon: <Castle className="w-5 h-5" />, name: "Clubhouse" },
        { icon: <PersonStanding className="w-5 h-5" />, name: "Swimming Pool" }, // Replaced Pool with PersonStanding as generic swimming representation or just text. Actually Pool exists in lucide? No, usually represented by Waves or Water. Let's use PersonStanding for 'leisure' or just keep text with generic icon if needed. Let's use Waves if available or generic.
        // Lucide Check: Pool is not standard. Waves is good. Or just stick to generic.
        { icon: <Users className="w-5 h-5" />, name: "Children’s Play Area" },
        { icon: <Tent className="w-5 h-5" />, name: "Cottages" },
        { icon: <Utensils className="w-5 h-5" />, name: "Community Kitchen" },
        { icon: <Dice5 className="w-5 h-5" />, name: "Indoor Games" },
        { icon: <Flame className="w-5 h-5" />, name: "Musical Campfire" },
        { icon: <CloudRain className="w-5 h-5" />, name: "Rain Dance" },
        { icon: <Bird className="w-5 h-5" />, name: "Bird Sanctuary" },
        { icon: <Bike className="w-5 h-5" />, name: "Cycling & Fishing" },
        { icon: <Target className="w-5 h-5" />, name: "Pet Park & Archery" },
    ];

    const highlights = [
        { icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />, name: "Immediate Registration", desc: "Secure your asset instantly." },
        { icon: <Zap className="w-5 h-5 text-amber-500" />, name: "24/7 Security", desc: "Surveillance & Guarded." },
        { icon: <Fingerprint className="w-5 h-5 text-blue-500" />, name: "RFID Tagging", desc: "Tech-enabled tree tracking." },
        { icon: <Droplets className="w-5 h-5 text-cyan-500" />, name: "Drip Irrigation", desc: "Automated water management." },
        { icon: <Sprout className="w-5 h-5 text-green-500" />, name: "Organic Farming", desc: "Chemical-free zone." },
        { icon: <Tractor className="w-5 h-5 text-orange-500" />, name: "Work-From-Farm", desc: "Modern connectivity in nature." },
        { icon: <TrendingUp className="w-5 h-5 text-purple-500" />, name: "High Appreciation", desc: "Strategic land value growth." },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4">Lifestyle & <span className="text-amber-600">Value</span></h2>
                <p className="text-lg text-stone-500 max-w-2xl mx-auto">
                    A perfect blend of luxury leisure and high-tech farming infrastructure.
                </p>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                    {/* Left - Amenities */}
                    <div className="bg-stone-50 rounded-[2rem] p-8 md:p-12">
                        <h3 className="text-2xl font-bold text-stone-800 mb-8 flex items-center gap-3">
                            <span className="w-8 h-1 bg-amber-500 rounded-full"></span>
                            Resort Amenities
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {amenities.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-stone-100 hover:border-amber-200 transition-colors">
                                    <div className="text-stone-400">{item.icon}</div>
                                    <span className="font-medium text-stone-700 text-sm">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Project Highlights */}
                    <div className="bg-stone-900 text-white rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
                        {/* Background Deco */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                            <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
                            Project Highlights
                        </h3>

                        <div className="space-y-4 relative z-10">
                            {highlights.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="mt-1 bg-white/10 p-2 rounded-lg">{item.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-white text-base">{item.name}</h4>
                                        <p className="text-stone-400 text-xs md:text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
