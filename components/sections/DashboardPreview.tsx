import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Smartphone, Camera, Sprout, FileBarChart, ShieldCheck, Database } from "lucide-react";
import { BorderTrail } from "@/components/ui/border-trail";

export function DashboardPreview() {
    return (
        <section className="bg-white overflow-hidden py-24 relative border-t border-slate-100">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 h-full w-1/3 bg-slate-50 translate-x-1/2 -skew-x-12" />

            <SectionWrapper className="relative z-10 py-0">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                            <ShieldCheck className="h-3 w-3" />
                            <span>Institutional Transparency</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-8 leading-tight text-slate-900 tracking-tight">
                            The Digital <br /> <span className="text-primary italic">Transparency Engine.</span>
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed font-light mb-12 max-w-xl">
                            Ownership should be data-driven. Our proprietary <strong>SIRE Client Portal</strong> provides real-time verification of your biological assets, bridging the gap between urban investment and rural management.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100 transition-transform hover:scale-110">
                                    <Camera className="h-6 w-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 font-heading">Live Farm View</h4>
                                <p className="text-sm text-slate-500 font-light leading-relaxed">Secure integration with site cameras for 24/7 visual verification of growth.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary border border-slate-100 transition-transform hover:scale-110">
                                    <Database className="h-6 w-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 font-heading">Asset Health Record</h4>
                                <p className="text-sm text-slate-500 font-light leading-relaxed">Digital ledger tracking individual tree girth, height, and soil pH levels.</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex justify-center">
                        <div className="relative w-[320px] h-[640px] bg-slate-900 rounded-[3rem] border-[12px] border-slate-800 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden ring-1 ring-white/10">
                            <BorderTrail className="stroke-primary/60" size={50} rx="48" />

                            {/* App Header */}
                            <div className="h-full w-full bg-slate-50 overflow-hidden relative">
                                <div className="bg-slate-900 p-8 pt-16 pb-10 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 h-32 w-32 bg-primary/20 blur-3xl" />
                                    <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mb-1 relative z-10">Client Portal</p>
                                    <h3 className="text-2xl font-heading font-bold relative z-10">Verified Asset #42</h3>
                                    <p className="text-xs text-white/40 mt-2 relative z-10">Sree Chandana Woods | Plot B</p>
                                </div>

                                {/* App Content */}
                                <div className="p-6 space-y-6">
                                    {/* Health Monitor */}
                                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Biological Status</span>
                                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 uppercase">Optimal</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full w-[94%] bg-emerald-500 rounded-full" />
                                        </div>
                                    </div>

                                    {/* Live Feed View */}
                                    <div className="h-40 bg-slate-800 rounded-2xl relative overflow-hidden group border border-slate-200">
                                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-bf436c4b26c6?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
                                        <div className="absolute inset-0 bg-slate-900/40" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                                                <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-3 left-4 text-[8px] font-bold text-white font-mono tracking-widest bg-black/40 px-2 py-1 rounded uppercase backdrop-blur-sm">Live • Estate Cam 04</div>
                                    </div>

                                    {/* Growth Ledger */}
                                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Girth Appreciation (cm)</p>
                                        <div className="flex items-end gap-2 h-20 justify-between px-1">
                                            {[35, 42, 48, 55, 68, 85].map((h, i) => (
                                                <div key={i} className="flex-1 bg-primary/20 hover:bg-primary transition-colors rounded-t-sm" style={{ height: `${h}%` }} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
