"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { whatsappLink } from "@/lib/data/offices";

export const HeroSection = () => {
    return (
        <section className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center">
            {/* Background with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2500&auto=format&fit=crop"
                    alt="Family looking at managed farmland"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
            </div>

            <div className="container relative z-10 px-4 pt-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    {/* Main Headline */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight drop-shadow-lg">
                        Land Investment is the <br />
                        <span className="text-amber-400">Safest Investment on Earth</span>
                    </h1>

                    {/* Sub-headline */}
                    <p className="text-lg md:text-2xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
                        Invest in managed sandalwood farmlands that secure your family’s future and grow with nature.
                    </p>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap justify-center gap-3 md:gap-6 py-4">
                        {[
                            "Government-Compliant Sandalwood",
                            "Immediate Registration",
                            "Managed Farmland Model",
                            "Long-Term Assured Value"
                        ].map((badge, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                <span className="text-sm md:text-base font-medium text-white">{badge}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                        <Button
                            size="lg"
                            className="bg-green-600 hover:bg-green-700 text-white border-none rounded-full px-8 py-6 h-auto text-lg font-bold shadow-lg hover:shadow-green-900/20 transition-all hover:scale-105"
                            asChild
                        >
                            <Link href={whatsappLink()} target="_blank">
                                <Phone className="w-5 h-5 mr-2" />
                                WhatsApp Now
                            </Link>
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm rounded-full px-8 py-6 h-auto text-lg font-medium hover:border-white/50 transition-all"
                        >
                            <Download className="w-5 h-5 mr-2" />
                            Download Brochure
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                </div>
            </motion.div>
        </section>
    );
};
