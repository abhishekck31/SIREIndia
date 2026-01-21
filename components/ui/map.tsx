"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import DottedMap from "dotted-map";

interface MapProps {
    dots?: Array<{
        start: { lat: number; lng: number; label?: string };
        end: { lat: number; lng: number; label?: string };
    }>;
    lineColor?: string;
}

export function ConnectivityMap({ dots = [], lineColor = "#10b981" }: MapProps) {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const [svgMap, viewBox, projectPoint] = useMemo(() => {
        // High resolution to get detail for Karnataka
        // CAUTION: Higher values = slower generation.
        // Karnataka is roughly 11N-19N, 74E-79E.
        // World is -90 to 90 lat. 
        // This represents ~4% of world height.
        const map = new DottedMap({ height: 1000, grid: "diagonal" });

        // Bounds for Karnataka (Approximate with buffer)
        const bounds = {
            lat: { min: 11.0, max: 19.0 },
            lng: { min: 73.5, max: 79.5 }
        };

        const points = map.getPoints().filter(p =>
            p.lat > bounds.lat.min && p.lat < bounds.lat.max &&
            p.lng > bounds.lng.min && p.lng < bounds.lng.max
        );

        if (points.length === 0) return ["", "0 0 100 100", (p: any) => ({ x: 0, y: 0 })];

        // Calculate bounding box in SVG coordinates
        const xs = points.map(p => p.x);
        const ys = points.map(p => p.y);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        const padding = 2;
        const vb = `${minX - padding} ${minY - padding} ${maxX - minX + padding * 2} ${maxY - minY + padding * 2}`;

        // Generate SVG path data for the points
        // We manually construct circles to have control
        const svgPoints = points.map(p => {
            return `<circle cx="${p.x}" cy="${p.y}" r="0.8" fill="currentColor" />`;
        }).join("");

        const projector = (lat: number, lng: number) => map.getPin({ lat, lng });

        return [svgPoints, vb, projector];
    }, []);

    if (!mounted) return <div className="h-full w-full bg-slate-950/50 animate-pulse rounded-3xl" />;

    return (
        <div className="w-full h-full relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800">
            <svg
                viewBox={viewBox}
                className="w-full h-full text-slate-700 dark:text-slate-600"
            >
                {/* Render Map Points */}
                <g dangerouslySetInnerHTML={{ __html: svgMap }} />

                {/* Render Connections */}
                {dots.map((dot, i) => {
                    const start = projectPoint(dot.start.lat, dot.start.lng);
                    const end = projectPoint(dot.end.lat, dot.end.lng);

                    return (
                        <g key={`path-${i}`}>
                            {/* Line */}
                            <motion.path
                                d={`M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${(start.y + end.y) / 2 - 5} ${end.x} ${end.y}`}
                                fill="none"
                                stroke={lineColor}
                                strokeWidth="0.8"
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
                            <circle cx={start.x} cy={start.y} r="1.5" fill={lineColor} className="animate-pulse" />
                            {/* End Point */}
                            <circle cx={end.x} cy={end.y} r="1.5" fill={lineColor} className="animate-pulse" />
                        </g>
                    );
                })}
            </svg>

            {/* Labels Overlay if needed */}
            <div className="absolute inset-0 pointer-events-none">
                {/* We could project labels here using absolute positioning if we mapped viewbox to pixels, but simpler to keep inside SVG if simple, or just skip labels for now to match "Minimal" aesthetic unless critical */}
            </div>
        </div>
    );
}
