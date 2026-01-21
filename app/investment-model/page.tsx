"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Check, X, Minus } from "lucide-react";

export default function InvestmentModelPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
                        The Physics of <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                            Real Asset Wealth.
                        </span>
                    </h1>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
                        Why Managed Farmland is emerging as the preferred inflation hedge for India's smart capital, outperforming gold and real estate volatility.
                    </p>
                </div>
            </section>

            {/* Triple Income Model */}
            <SectionWrapper className="bg-white">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">The Wealth Engine</h2>
                    <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">Triple Income Stream</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "1. Land Appreciation",
                            desc: "Underlying land value growth driven by infrastructure (highways, industrial corridors/SEZs) and urbanization proximity.",
                            rate: "12-18%",
                            label: "Typical CAGR"
                        },
                        {
                            title: "2. Operational Yield",
                            desc: "Annual income from short-term intercrops (pulses, banana, papaya) and mid-term crops (coffee, pepper) that covers maintenance.",
                            rate: "Tax-Free",
                            label: "Agri Income"
                        },
                        {
                            title: "3. Timber Wealth",
                            desc: "Lump-sum wealth creation from high-value timber (Sandalwood, Mahogany, Teak) harvest at maturity (12-15 years).",
                            rate: "10x-50x",
                            label: "ROI Potential"
                        }
                    ].map((item, i) => (
                        <div key={i} className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300">
                            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center font-bold text-xl text-primary shadow-sm mb-6">
                                {i + 1}
                            </div>
                            <h4 className="text-2xl font-bold text-slate-900 mb-4 font-heading">{item.title}</h4>
                            <p className="text-slate-600 mb-8 h-20">{item.desc}</p>
                            <div className="border-t border-slate-200 pt-6">
                                <p className="text-4xl font-bold text-slate-900">{item.rate}</p>
                                <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">{item.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Comparison Table */}
            <SectionWrapper className="bg-slate-50">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">Asset Class Battle</h2>
                    <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900">Farmland vs The Rest</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full bg-white rounded-[2rem] shadow-xl overflow-hidden border-collapse">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="p-6 text-left font-heading text-xl">Parameter</th>
                                <th className="p-6 text-center bg-primary text-white font-bold text-xl">Managed Farmland</th>
                                <th className="p-6 text-center text-white/70">Urban Real Estate</th>
                                <th className="p-6 text-center text-white/70">Mutual Funds</th>
                                <th className="p-6 text-center text-white/70">Gold</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {[
                                { param: "Entry Cost", farm: "Low (₹500/sqft)", urb: "High (₹5000+/sqft)", mf: "Flexible", gold: "Flexible" },
                                { param: "Volatility", farm: "Very Low", urb: "Medium", mf: "High", gold: "Low" },
                                { param: "Appreciation", farm: "High (Emerging)", urb: "Saturated", mf: "Variable", gold: "Inflation-linked" },
                                { param: "Tax on Income", farm: "0% (Tax-Free)", urb: "30% (Rental)", mf: "15% (STCG) / 10%", gold: "Taxable" },
                                { param: "Maintenance", farm: "Fully Managed", urb: "Active Mgmt Needed", mf: "Passive", gold: "Storage Cost" },
                                { param: "Emotional Value", farm: "High (Lifestyle)", urb: "Low", mf: "None", gold: "Medium" }
                            ].map((row, i) => (
                                <tr key={i} className="hover:bg-slate-50/50">
                                    <td className="p-6 font-bold text-slate-900">{row.param}</td>
                                    <td className="p-6 text-center font-bold text-primary bg-primary/5">{row.farm}</td>
                                    <td className="p-6 text-center text-slate-600">{row.urb}</td>
                                    <td className="p-6 text-center text-slate-600">{row.mf}</td>
                                    <td className="p-6 text-center text-slate-600">{row.gold}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
