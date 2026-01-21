"use client";

import { cva, type VariantProps } from "class-variance-authority";
import {
    motion,
    MotionValue,
    useMotionValue,
    useSpring,
    useTransform,
    AnimatePresence,
} from "framer-motion";
import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedDockProps extends React.ComponentProps<"div"> {
    items: {
        icon: React.ReactNode;
        label?: string;
        onClick?: () => void;
    }[];
    className?: string;
    distance?: number;
    magnification?: number;
}

const DEFAULT_MAGNIFICATION = 60;
const DEFAULT_DISTANCE = 140;

const dockVariants = cva(
    "mx-auto w-max h-[58px] p-2 flex gap-2 rounded-2xl border supports-backdrop-blur:bg-white/10 supports-backdrop-blur:dark:bg-black/10 backdrop-blur-md",
);

export function AnimatedDock({
    items,
    className,
    children,
    magnification = DEFAULT_MAGNIFICATION,
    distance = DEFAULT_DISTANCE,
    ...props
}: AnimatedDockProps) {
    const mouseX = useMotionValue(Infinity);

    const renderChildren = () => {
        return items.map((item, idx) => (
            <DockIcon
                key={idx}
                mouseX={mouseX}
                magnification={magnification}
                distance={distance}
                label={item.label}
                onClick={item.onClick}
            >
                {item.icon}
            </DockIcon>
        ));
    };

    return (
        <motion.div
            onMouseMove={(e: any) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className={cn(dockVariants({ className }), className)}
            {...(props as any)}
        >
            {children || renderChildren()}
        </motion.div>
    );
}

interface DockIconProps {
    magnification: number;
    distance: number;
    mouseX: MotionValue<number>;
    children: React.ReactNode;
    label?: string;
    onClick?: () => void;
}

function DockIcon({
    magnification,
    distance,
    mouseX,
    children,
    label,
    onClick,
}: DockIconProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const distanceCalc = useTransform(mouseX, (val) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(
        distanceCalc,
        [-distance, 0, distance],
        [40, magnification, 40]
    );

    const width = useSpring(widthSync, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });

    return (
        <div className="relative group">
            {/* Tooltip */}
            <AnimatePresence>
                {isHovered && label && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, x: "-50%" }}
                        animate={{ opacity: 1, y: 0, x: "-50%" }}
                        exit={{ opacity: 0, y: 2, x: "-50%" }}
                        className="absolute -top-10 left-1/2 w-fit whitespace-nowrap rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 pointer-events-none z-50"
                    >
                        {label}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                ref={ref}
                style={{ width }}
                className="aspect-square cursor-pointer rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                onClick={onClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <motion.div className="flex h-full w-full items-center justify-center text-slate-600 dark:text-slate-200">
                    {children}
                </motion.div>
            </motion.div>
        </div>
    );
}
