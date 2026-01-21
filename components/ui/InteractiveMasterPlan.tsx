"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Info, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for Plots
const mockPlots = Array.from({ length: 24 }).map((_, i) => ({
    id: `P-${101 + i}`,
    status: i % 3 === 0 ? "sold" : i % 5 === 0 ? "reserved" : "available",
    size: "5,500 Sq.ft",
    price: "₹42.5 Lakhs",
    facing: i % 2 === 0 ? "East" : "North",
    features: ["Corner Plot", "Park View"]
}));

export function InteractiveMasterPlan() {
    const [selectedPlot, setSelectedPlot] = useState<typeof mockPlots[0] | null>(null);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Availability</h2>
                    <h3 className="text-3xl font-bold font-heading text-slate-900">Master Layout</h3>
                    <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                        Explore our sustainable township design. Green plots are available. Click on any plot to view detailed specifications.
                    </p>
                </div>

                <div className="relative w-full aspect-[16/9] bg-slate-100 rounded-[3rem] overflow-hidden border-2 border-slate-200 shadow-inner p-8 md:p-16">
                    {/* Simplified SVG Map Representation */}
                    <div className="absolute inset-0 bg-[#e6eee8] opacity-50" />

                    {/* Roads */}
                    <div className="absolute top-1/2 left-0 right-0 h-12 bg-slate-300 transform -translate-y-1/2 z-0" />
                    <div className="absolute top-0 bottom-0 left-1/3 w-12 bg-slate-300 z-0" />

                    {/* Park Feature */}
                    <div className="absolute top-[10%] right-[10%] w-[20%] h-[30%] bg-emerald-100 rounded-[2rem] border-2 border-emerald-200 flex items-center justify-center z-0">
                        <span className="text-emerald-800 font-bold font-heading opacity-50 uppercase tracking-widest text-xs">Community Park</span>
                    </div>

                    {/* Plots Grid */}
                    <div className="relative z-10 grid grid-cols-6 gap-4 h-full">
                        {mockPlots.map((plot) => (
                            <div
                                key={plot.id}
                                onClick={() => setSelectedPlot(plot)}
                                className={cn(
                                    "rounded-xl border-2 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 shadow-sm group",
                                    plot.status === "available"
                                        ? "bg-emerald-500 border-emerald-600 hover:bg-emerald-400"
                                        : plot.status === "sold"
                                            ? "bg-slate-300 border-slate-400 cursor-not-allowed opacity-80"
                                            : "bg-amber-400 border-amber-500 hover:bg-amber-300"
                                )}
                            >
                                <span className={cn(
                                    "font-bold text-xs truncate",
                                    plot.status === "available" ? "text-white" : "text-slate-600"
                                )}>
                                    {plot.id}
                                </span>

                                {/* Tooltip on Hover */}
                                {plot.status === "available" && (
                                    <div className="absolute bottom-full mb-2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                        Click for details
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-slate-200 flex gap-6 text-xs font-bold z-20">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-emerald-500" /> Available
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-amber-400" /> Reserved
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-slate-300" /> Sold
                        </div>
                    </div>
                </div>

                {/* Plot Details Modal */}
                <Dialog open={!!selectedPlot} onOpenChange={() => setSelectedPlot(null)}>
                    <DialogContent className="sm:max-w-md bg-white">
                        <DialogHeader>
                            <DialogTitle className="flex items-center justify-between">
                                <span className="font-heading text-2xl">Plot {selectedPlot?.id}</span>
                                <Badge variant={selectedPlot?.status === "available" ? "default" : "secondary"} className="uppercase">
                                    {selectedPlot?.status}
                                </Badge>
                            </DialogTitle>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <p className="text-slate-500 mb-1">Dimensions</p>
                                    <p className="font-bold text-slate-900">{selectedPlot?.size}</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <p className="text-slate-500 mb-1">Orientation</p>
                                    <p className="font-bold text-slate-900">{selectedPlot?.facing} Facing</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-slate-500 text-sm mb-3">Highlights</p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedPlot?.features.map((f, i) => (
                                        <Badge key={i} variant="outline" className="border-primary/20 text-primary bg-primary/5">
                                            {f}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {selectedPlot?.status === "available" ? (
                                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Base Price</p>
                                        <p className="text-2xl font-bold text-slate-900">{selectedPlot?.price}</p>
                                    </div>
                                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full">
                                        Reserve Now
                                    </Button>
                                </div>
                            ) : (
                                <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-center text-slate-500 font-bold">
                                    This unit is currently {selectedPlot?.status}.
                                </div>
                            )}
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </section>
    );
}
