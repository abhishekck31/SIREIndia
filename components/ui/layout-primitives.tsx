"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// 1. PAGE ROOT
export const PageRoot = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <main className={cn("min-h-screen bg-neutral-100 text-black font-sans selection:bg-orange-100 selection:text-orange-900 pb-4", className)}>
            {children}
        </main>
    );
};

// 2. HERO BLOCK (Top Card)
export const HeroBlock = ({
    title,
    subtitle,
    background,
    children,
    className
}: {
    title: React.ReactNode;
    subtitle?: string;
    background?: string;
    children?: React.ReactNode;
    className?: string;
}) => {
    return (
        <section className={cn(
            "relative rounded-[2.5rem] shadow-sm mx-4 mt-24 mb-4 pt-20 pb-20 md:pt-32 md:pb-24 px-6 overflow-hidden bg-white",
            className
        )}>
            {background && (
                <div className="absolute inset-0 z-0">
                    <img src={background} alt="Hero Background" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40" />
                </div>
            )}

            <div className="max-w-screen-2xl mx-auto text-center space-y-8 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={cn(
                        "text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight leading-[1.05]",
                        background ? "text-white" : "text-black"
                    )}
                >
                    {title}
                </motion.h1>

                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className={cn(
                            "text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light",
                            background ? "text-neutral-200" : "text-neutral-500"
                        )}
                    >
                        {subtitle}
                    </motion.p>
                )}

                {children && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="pt-8"
                    >
                        {children}
                    </motion.div>
                )}
            </div>
        </section>
    );
};

// 3. STANDARD SECTION (White Card)
export const SectionBlock = ({
    children,
    className,
    variant = "white", // white or black
    id
}: {
    children: React.ReactNode;
    className?: string;
    variant?: "white" | "black";
    id?: string;
}) => {
    return (
        <section
            id={id}
            className={cn(
                "rounded-[2.5rem] shadow-sm mx-4 mb-4 py-20 px-6",
                variant === "white" ? "bg-white text-black" : "bg-black text-white shadow-lg",
                className
            )}
        >
            <div className="container mx-auto px-4 max-w-6xl">
                {children}
            </div>
        </section>
    );
};

// 4. TITLE BLOCK (For Sections)
export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="text-neutral-500 max-w-2xl mx-auto text-lg">{subtitle}</p>}
    </div>
);
