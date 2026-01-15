"use client";

import { SectionWrapper } from "@/components/layout/SectionWrapper";

export function TrustBar() {
    return (
        <div className="bg-slate-50 border-b border-slate-100 py-10">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">
                    Featured In & Partners in Ecology
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Placeholder Text Logos for now until SVG assets are available */}
                    <span className="text-xl font-bold font-serif text-slate-600">Forbes</span>
                    <span className="text-xl font-bold font-serif text-slate-600">The Economic Times</span>
                    <span className="text-xl font-bold font-serif text-slate-600">GKVK University</span>
                    <span className="text-xl font-bold font-serif text-slate-600">IWST</span>
                    <span className="text-xl font-bold font-serif text-slate-600">Amrit Maal</span>
                </div>
            </div>
        </div>
    );
}
