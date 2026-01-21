"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Globe, Award } from "lucide-react";

export function TrustBar() {
    return (
        <section className="bg-primary py-12 text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10 mix-blend-multiply" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-8 md:gap-12">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center">
                            <Globe className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold text-lg leading-none">SDG 15</p>
                            <p className="text-xs text-white/70 uppercase tracking-wider">Sustainable Development</p>
                        </div>
                    </div>

                    <div className="w-[1px] h-12 bg-white/20 hidden md:block" />

                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold text-lg leading-none">Blockchain Ready</p>
                            <p className="text-xs text-white/70 uppercase tracking-wider">Immutable Records</p>
                        </div>
                    </div>

                    <div className="w-[1px] h-12 bg-white/20 hidden md:block" />

                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center">
                            <Leaf className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold text-lg leading-none">Carbon Negative</p>
                            <p className="text-xs text-white/70 uppercase tracking-wider">Eco-Certified</p>
                        </div>
                    </div>

                    <div className="w-[1px] h-12 bg-white/20 hidden md:block" />

                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center">
                            <Award className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold text-lg leading-none">RERA Registered</p>
                            <p className="text-xs text-white/70 uppercase tracking-wider">100% Compliant</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
