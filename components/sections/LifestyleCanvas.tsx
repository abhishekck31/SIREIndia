"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const cards = [
    {
        id: 1,
        title: "The Weekend Farmer",
        category: "Lifestyle",
        src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2000&auto=format&fit=crop",
        link: "/managed-farmlands"
    },
    {
        id: 2,
        title: "Sandalwood Legacy",
        category: "Wealth Creation",
        src: "https://images.unsplash.com/photo-1622383529984-60c705096576?q=80&w=2000&auto=format&fit=crop",
        link: "/collections/sandalwood"
    },
    {
        id: 3,
        title: "Misty Mornings",
        category: "Coffee Estates",
        src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2000&auto=format&fit=crop",
        link: "/collections/coffee"
    },
    {
        id: 4,
        title: "Future Ready",
        category: "Urban Living",
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
        link: "/collections/residential"
    },
    {
        id: 5,
        title: "Harvest Joy",
        category: "Community",
        src: "https://images.unsplash.com/photo-1595856552277-c376c986eb02?q=80&w=2000&auto=format&fit=crop",
        link: "/managed-farmlands"
    },
];

export function LifestyleCanvas() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-55%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-slate-950 text-white">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="absolute top-10 left-10 z-20 max-w-md">
                    <div className="flex items-center gap-2 text-emerald-400 mb-4">
                        <Sparkles className="h-5 w-5" />
                        <span className="text-xs font-bold uppercase tracking-[0.2em]">The SIRE Life</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-6">
                        More Than Just <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
                            Land.
                        </span>
                    </h2>
                    <p className="text-white/60 text-lg font-light leading-relaxed">
                        It's about the mornings you reclaim. The legacy you plant. The weekends that feel like a lifetime.
                    </p>
                </div>

                <motion.div style={{ x }} className="flex gap-10 pl-[50vw]">
                    {cards.map((card) => (
                        <Card key={card.id} card={card} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

const Card = ({ card }: { card: typeof cards[0] }) => {
    return (
        <Link href={card.link} className="group relative h-[450px] w-[350px] md:h-[600px] md:w-[450px] overflow-hidden rounded-[2.5rem] bg-slate-800 shrink-0 border border-white/10">
            <div
                style={{
                    backgroundImage: `url(${card.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                <span className="text-xs font-bold uppercase tracking-widest text-white">{card.category}</span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl font-bold font-heading text-white mb-4">{card.title}</h3>
                <div className="flex items-center gap-2 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-sm font-bold uppercase tracking-widest">Explore</span>
                    <ArrowRight className="h-4 w-4" />
                </div>
            </div>
        </Link>
    );
};
