"use client";

import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Calculator, IndianRupee, TrendingUp } from "lucide-react";

export function ROICalculator() {
    const [investment, setInvestment] = useState(20); // In Lakhs
    const [appreciationRate, setAppreciationRate] = useState(12); // %
    const [timberYield, setTimberYield] = useState(150); // In Lakhs (at year 15)

    const [data, setData] = useState<any[]>([]);
    const [totalValue, setTotalValue] = useState(0);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const newData = [];
        let currentValue = investment * 100000;

        for (let year = 0; year <= 15; year++) {
            // Land Appreciation Logic
            currentValue = currentValue * (1 + appreciationRate / 100);

            // Timber Spike at Year 15
            let timberValue = 0;
            if (year === 15) {
                timberValue = timberYield * 100000;
            }

            newData.push({
                year: `Yr ${year}`,
                landValue: Math.round(currentValue / 100000), // Convert back to Lakhs for chart
                timberValue: Math.round(timberValue / 100000),
                total: Math.round((currentValue + timberValue) / 100000)
            });
        }
        setData(newData);
        setTotalValue(newData[15].total);
    }, [investment, appreciationRate, timberYield]);

    return (
        <section className="py-12 bg-slate-50">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-10">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-2">Financial Projection</h2>
                    <h3 className="text-3xl font-bold font-heading text-slate-900">Wealth Calculator</h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Controls */}
                    <Card className="lg:col-span-4 shadow-xl border-0">
                        <CardHeader className="bg-slate-900 text-white rounded-t-xl">
                            <CardTitle className="flex items-center gap-2">
                                <Calculator className="h-5 w-5 text-primary" />
                                <span>Input Parameters</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-8 pt-8">
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <label className="text-sm font-bold text-slate-600">Initial Investment</label>
                                    <span className="font-bold text-primary">₹{investment} Lakhs</span>
                                </div>
                                <Slider
                                    value={[investment]}
                                    onValueChange={(val) => setInvestment(val[0])}
                                    min={10}
                                    max={100}
                                    step={5}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-slate-400">Base land cost for approx 5-10 Guntas.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <label className="text-sm font-bold text-slate-600">Land Appreciation (CAGR)</label>
                                    <span className="font-bold text-primary">{appreciationRate}%</span>
                                </div>
                                <Slider
                                    value={[appreciationRate]}
                                    onValueChange={(val) => setAppreciationRate(val[0])}
                                    min={8}
                                    max={25}
                                    step={1}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-slate-400">Historical market average: 12-18%.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <label className="text-sm font-bold text-slate-600">Est. Timber Yield (Yr 15)</label>
                                    <span className="font-bold text-primary">₹{timberYield} Lakhs</span>
                                </div>
                                <Slider
                                    value={[timberYield]}
                                    onValueChange={(val) => setTimberYield(val[0])}
                                    min={50}
                                    max={300}
                                    step={10}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-slate-400">Harvest value of Sandalwood/Teak.</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Chart & Result */}
                    <Card className="lg:col-span-8 shadow-xl border-0 overflow-hidden flex flex-col">
                        <div className="p-6 bg-white border-b border-slate-100 flex justify-between items-center">
                            <div>
                                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mb-1">Projected Wealth (15 Yrs)</p>
                                <p className="text-4xl font-bold font-heading text-slate-900 flex items-center">
                                    <IndianRupee className="h-8 w-8 text-slate-400 mr-1" />
                                    {totalValue} <span className="text-lg text-slate-500 ml-1">Lakhs</span>
                                </p>
                            </div>
                            <div className="hidden md:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold">
                                <TrendingUp className="h-4 w-4" />
                                {(totalValue / investment).toFixed(1)}x ROI
                            </div>
                        </div>

                        <div className="flex-1 min-h-[400px] h-[400px] p-4">
                            {mounted ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                        <XAxis dataKey="year" stroke="#94a3b8" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} unit="L" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                            itemStyle={{ color: '#fff' }}
                                            cursor={{ stroke: '#cbd5e1' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="total"
                                            stroke="#d97706"
                                            strokeWidth={3}
                                            dot={{ r: 4, fill: '#d97706' }}
                                            activeDot={{ r: 8 }}
                                            name="Total Wealth"
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full w-full flex items-center justify-center text-slate-400">
                                    Loading Chart...
                                </div>
                            )}
                        </div>
                        <div className="bg-slate-50 p-4 text-center text-xs text-slate-400 italic">
                            *Projections based on historical data. Actual returns may vary due to market conditions and biological factors.
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
