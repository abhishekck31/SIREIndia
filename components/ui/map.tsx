"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface MapProps {
    dots?: Array<{
        start: { lat: number; lng: number; label?: string };
        end: { lat: number; lng: number; label?: string };
    }>;
    lineColor?: string;
}

export function ConnectivityMap({ dots = [], lineColor = "#10b981" }: MapProps) {
    // Karnataka/South India roughly
    const bounds = {
        minLat: 11.5, // South (Mysore is ~12.3)
        maxLat: 15.5, // North (Karwar is ~14.8, Goa is higher)
        minLng: 74.0, // West (Mangalore is ~74.8)
        maxLng: 78.5  // East (Bangalore is ~77.6, Kolar is further)
    };

    const normalize = (lat: number, lng: number) => {
        const y = 100 - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 100;
        const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
        return { x, y };
    };

    // Generate a static background grid of dots to simulate the "map" feel
    // without heavy computation or unreliable world map data.
    const backgroundDots = useMemo(() => {
        const dots = [];
        for (let i = 0; i < 20; i++) {
            for (let j = 0; j < 15; j++) {
                if (Math.random() > 0.7) continue; // Random sparsity
                dots.push({
                    x: (i / 19) * 100,
                    y: (j / 14) * 100,
                    opacity: Math.random() * 0.3 + 0.1
                });
            }
        }
        return dots;
    }, []);

    return (
        <div className="w-full h-full relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800">
            <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full text-slate-700 dark:text-slate-600 absolute inset-0"
            >
                {/* Abstract Background Grid */}
                {backgroundDots.map((dot, i) => (
                    <circle
                        key={i}
                        cx={dot.x}
                        cy={dot.y}
                        r="0.5"
                        fill="currentColor"
                        opacity={dot.opacity}
                    />
                ))}

                {/* Connections */}
                {dots.map((dot, i) => {
                    const start = normalize(dot.start.lat, dot.start.lng);
                    const end = normalize(dot.end.lat, dot.end.lng);

                    return (
                        <g key={`path-${i}`}>
                            {/* Line */}
                            <motion.path
                                d={`M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${(start.y + end.y) / 2 - 5} ${end.x} ${end.y}`}
                                fill="none"
                                stroke={lineColor}
                                strokeWidth="0.5"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.6 }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    ease: "linear",
                                    delay: i * 0.5
                                }}
                            />
                            {/* Start Point */}
                            <circle cx={start.x} cy={start.y} r="1" fill={lineColor} className="animate-pulse">
                                <title>{dot.start.label || `${dot.start.lat}, ${dot.start.lng}`}</title>
                            </circle>
                            {/* End Point */}
                            <circle cx={end.x} cy={end.y} r="1" fill={lineColor} className="animate-pulse">
                                <title>{dot.end.label || `${dot.end.lat}, ${dot.end.lng}`}</title>
                            </circle>
                        </g>
                    );
                })}
            </svg>

            {/* Optional: Overlay Text for Context */}
            <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">
                LIVE CONNECTIVITY STATUS
            </div>
        </div>
    );
}
