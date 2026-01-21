"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HorizontalScrollProps {
    images: string[];
}

export const HorizontalScroll = ({ images }: HorizontalScrollProps) => {
    const targetRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        // "start end" -> when top of element hits bottom of viewport (start of scroll into view)
        // "end start" -> when bottom of element hits top of viewport (end of scroll out of view)
        // But for sticky pinning, we usually want: 
        // "start start" (when top hits top) to "end end" (when bottom hits bottom) ?
        // Actually, "start start" is ideal for the pin to engage immediately if we use sticky top-0.
        offset: ["start start", "end end"]
    });

    // Transform scroll progress to horizontal movement.
    // We move from 0% (start) to -X% (end). 
    // With ~10 images in a flex row, width is roughly 10 * 400px = 4000px.
    // Viewport is ~1000px. So we need to shift ~3000px left.
    // Percentage wise, we shift about 85-90% of the strip's width? 
    // Let's try -85% to be safe, or just use a large pixel value if we knew it.
    // Easiest is percentage of the Container's width if container is fit-content? 
    // The motion div will have a wide width. 
    // Let's transform x to -100% + viewport width roughly.
    // simple approximation:
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

    return (
        // The "Track" - tall container to create scroll space
        <section ref={targetRef} className="relative h-[300vh] bg-transparent mx-4 mb-4">
            {/* The Sticky "Card" - stays fixed while we scroll the track */}
            <div className="sticky top-20 h-[85vh] bg-white rounded-[2.5rem] shadow-sm overflow-hidden flex flex-col justify-center">

                {/* Header Section (Static inside the card) */}
                <div className="container mx-auto px-6 pt-12 md:flex justify-between items-end shrink-0">
                    <div className="max-w-xl">
                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
                            Curated for <br />
                            <span className="text-orange-600">Biophilic Living.</span>
                        </h2>
                        <p className="text-neutral-500 text-lg font-light">
                            Immerse yourself in landscapes where luxury meets raw nature.
                        </p>
                    </div>
                </div>

                {/* Scrollable Gallery Area */}
                <div className="flex-1 flex items-center overflow-hidden pl-6">
                    <motion.div style={{ x }} className="flex gap-8">
                        {images.map((src, i) => (
                            <div
                                key={i}
                                className="relative group shrink-0 w-[300px] h-[400px] md:w-[450px] md:h-[500px] rounded-[2.5rem] overflow-hidden shadow-md"
                            >
                                <img
                                    src={src}
                                    alt={`Gallery Image ${i + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                            </div>
                        ))}
                        {/* Add some buffer spacer at end */}
                        <div className="w-[10vw] shrink-0"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
