"use client";

import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function ProblemSolution() {
    return (
        <SectionWrapper className="bg-white p-0 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
                {/* LEFT: The Problem (Urban Chaos) */}
                <div className="relative group overflow-hidden bg-slate-100 flex items-center justify-center p-10">
                    {/* Grayscale / chaotic imagery placeholder */}
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449824913929-2b6a3ee0bc8d?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-60 transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply" />

                    <div className="relative z-10 max-w-md text-center md:text-left">
                        <span className="inline-block py-1 px-3 rounded-full bg-red-100/10 border border-red-500/30 text-red-200 text-xs font-bold uppercase tracking-wider mb-4">
                            The Reality
                        </span>
                        <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Urban <span className="text-red-400">Chaos.</span>
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Traffic, pollution, stress, and a skyline of concrete. Is this the legacy you want to leave behind?
                        </p>
                    </div>
                </div>

                {/* RIGHT: The Solution (Nature) */}
                <div className="relative group overflow-hidden bg-emerald-900 flex items-center justify-center p-10">
                    {/* Vibrant nature imagery placeholder */}
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center opacity-80 transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-emerald-900/30 mix-blend-overlay" />

                    <div className="relative z-10 max-w-md text-center md:text-left">
                        <span className="inline-block py-1 px-3 rounded-full bg-emerald-100/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
                            The Escape
                        </span>
                        <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                            Wealth that <span className="text-emerald-400 font-serif italic">Breathes.</span>
                        </h3>
                        <p className="text-emerald-50 text-lg leading-relaxed mb-8">
                            Escape the concrete jungle. Own a sanctuary that grows in value while you find your peace.
                        </p>
                        <Button variant="outline" className="text-white border-white hover:bg-white hover:text-emerald-900 rounded-full px-8 gap-2">
                            Start Your Journey <ArrowRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
