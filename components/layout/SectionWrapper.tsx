"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    containerClassName?: string;
    variant?: "default" | "light" | "dark" | "gradient";
    rounded?: "none" | "top" | "bottom" | "both";
    overlap?: boolean;
}

export function SectionWrapper({
    children,
    className,
    containerClassName,
    variant = "default",
    rounded = "none",
    overlap = false,
    ...props
}: SectionWrapperProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

    const getVariantClasses = () => {
        switch (variant) {
            case "light": return "bg-slate-50";
            case "dark": return "bg-slate-900 text-white";
            case "gradient": return "bg-gradient-to-br from-slate-50 to-white";
            default: return "bg-background";
        }
    };

    const getRoundedClasses = () => {
        switch (rounded) {
            case "top": return "rounded-t-[3rem]";
            case "bottom": return "rounded-b-[3rem]";
            case "both": return "rounded-[3rem]";
            default: return "";
        }
    };

    return (
        <section
            ref={ref}
            className={cn(
                "relative z-10 w-full py-24 transition-all duration-700",
                getVariantClasses(),
                getRoundedClasses(),
                overlap ? "-mt-20 z-20" : "", // Negative margin for overlap effect
                className
            )}
            {...props}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn("container mx-auto px-6 max-w-7xl", containerClassName)}
            >
                {children}
            </motion.div>
        </section>
    );
}
