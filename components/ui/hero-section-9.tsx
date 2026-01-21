"use client";

import { motion } from 'framer-motion';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import React from 'react';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';

interface StatProps {
    value: string;
    label: string;
    icon: React.ReactNode;
}

interface ActionProps {
    text: string;
    href: string;
    variant?: ButtonProps['variant'];
    className?: string;
    icon?: React.ReactNode;
}

interface HeroSectionProps {
    title: React.ReactNode;
    subtitle: string;
    actions: ActionProps[];
    stats: StatProps[];
    image: string; // Changed to single image for cinematic effect
    className?: string;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

const HeroSection = ({ title, subtitle, actions, stats, image, className }: HeroSectionProps) => {
    return (
        <section className={cn('relative w-full overflow-hidden bg-background pt-32 pb-24 sm:pt-40 sm:pb-32 rounded-b-[3rem] shadow-sm z-10', className)}>
            <AnimatedGridPattern
                numSquares={40}
                maxOpacity={0.15}
                duration={4}
                repeatDelay={1.2}
                className={cn(
                    "absolute inset-0 z-0 h-full w-full",
                    "text-primary/20",
                    "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]",
                    "hidden sm:block"
                )}
            />

            <div className="container relative z-10 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                <motion.div
                    className="flex flex-col text-center lg:text-left"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h1
                        className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-slate-900 leading-[1.1]"
                        variants={itemVariants}
                    >
                        {title}
                    </motion.h1>
                    <motion.p
                        className="mt-6 text-lg md:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed"
                        variants={itemVariants}
                    >
                        {subtitle}
                    </motion.p>

                    <motion.div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4" variants={itemVariants}>
                        {actions.map((action, index) => (
                            <Button key={index} href={action.href} variant={action.variant} size="lg" className={cn("min-w-[160px]", action.className)}>
                                {action.icon && <span className="mr-2">{action.icon}</span>}
                                {action.text}
                            </Button>
                        ))}
                    </motion.div>

                    <motion.div
                        className="mt-12 grid grid-cols-2 gap-6 pt-8 border-t border-slate-200"
                        variants={itemVariants}
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="flex items-start gap-4 text-left">
                                <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm">{stat.value}</p>
                                    <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    className="relative h-[350px] sm:h-[350px] lg:h-[350px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
                    <img
                        src={image}
                        alt="Managed Farmland"
                        className="h-[350px] w-full object-cover scale-105 hover:scale-100 transition-transform"
                        style={{ transitionDuration: "2000ms" }}
                    />
                    <div className="absolute bottom-8 left-8 right-8 z-20">
                        <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-primary shadow-lg">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Sire India
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
