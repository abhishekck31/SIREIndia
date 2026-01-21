"use client";

import { cn } from "@/lib/utils";
import { motion, Transition } from "framer-motion";

type BorderTrailProps = {
    className?: string;
    size?: number; // Length of the trail as percentage of total perimeter
    transition?: Transition;
    rx?: number | string; // Border radius
    strokeWidth?: number;
};

export function BorderTrail({
    className,
    size = 30, // Percentage of path length
    transition = {
        repeat: Infinity,
        duration: 3,
        ease: "linear",
    },
    rx = "24", // Default to rounded-3xl approx
    strokeWidth = 2,
}: BorderTrailProps) {
    return (
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] z-0">
            <svg
                className="absolute inset-0 h-full w-full"
                width="100%"
                height="100%"
                xmlns="http://www.w3.org/2000/svg"
            >
                <rect
                    className={cn("h-full w-full stroke-slate-200/20", className?.includes("bg-") ? "" : "")} // Optional subtle track
                    width="100%"
                    height="100%"
                    fill="none"
                    rx={rx}
                    ry={rx}
                    strokeWidth={strokeWidth}
                />
                <motion.rect
                    className={cn("h-full w-full stroke-primary", className)}
                    width="100%"
                    height="100%"
                    fill="none"
                    rx={rx}
                    ry={rx}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    initial={{ pathLength: size / 100, opacity: 1 }}
                    animate={{
                        pathLength: [size / 100, size / 100],
                        pathOffset: [0, 1]
                    }}
                    transition={transition}
                />
            </svg>
        </div>
    );
}
