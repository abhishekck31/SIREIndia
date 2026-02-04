"use client";

import { motion } from "framer-motion";
import { Tag } from "lucide-react";

export const PreLaunchOffer = () => {
    return (
        <section className="bg-amber-50 border-b border-amber-100 py-4 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-screen-xl">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-center md:text-left">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full shadow-sm animate-pulse">
                        <Tag className="w-4 h-4 fill-white" />
                        <span className="text-sm font-bold tracking-wide uppercase">Pre-Launch Offer</span>
                    </div>

                    {/* Offer Content */}
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-8">
                        <div>
                            <span className="text-amber-900 font-bold text-2xl md:text-3xl">₹349 <span className="text-lg text-amber-900/60 font-medium">/ Sq.ft</span></span>
                        </div>
                        <div className="h-8 w-px bg-amber-200 hidden sm:block"></div>
                        <div>
                            <p className="text-amber-800 font-medium text-sm md:text-base">Limited plots available | Early investors only</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
