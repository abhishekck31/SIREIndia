import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Smartphone, Camera, Sprout, FileBarChart } from "lucide-react";

export function DashboardPreview() {
    return (
        <section className="bg-primary overflow-hidden py-24 relative">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 bg-secondary/30 rounded-full blur-3xl" />

            <SectionWrapper className="relative z-10 py-0">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 text-white">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-accent text-sm font-medium mb-6">
                            <Smartphone className="h-4 w-4" />
                            <span>Post-Purchase Experience</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 leading-tight">
                            The Absentee Owner's <br /> <span className="text-accent italic">Peace of Mind</span>
                        </h2>
                        <p className="text-lg text-white/80 leading-relaxed font-light mb-10">
                            Ownership should be effortless. Our proprietary <strong>Owner Dashboard</strong> keeps you connected to your land, wherever you are in the world. Watch your legacy grow in real-time.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex gap-4">
                                <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center text-accent shrink-0">
                                    <Camera className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Live CCTV Access</h4>
                                    <p className="text-sm text-white/60 font-light">24/7 view of your plantation.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center text-accent shrink-0">
                                    <Sprout className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Growth Reports</h4>
                                    <p className="text-sm text-white/60 font-light">Quarterly agronomy updates.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center text-accent shrink-0">
                                    <FileBarChart className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1">Soil Health Data</h4>
                                    <p className="text-sm text-white/60 font-light">Real-time nutrient monitoring.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex justify-center">
                        <div className="relative w-[300px] h-[600px] bg-black rounded-[40px] border-8 border-slate-800 shadow-2xl overflow-hidden ring-1 ring-white/20">
                            {/* Fake Mobile App UI */}
                            <div className="absolute top-0 left-0 right-0 h-6 bg-black z-20 flex justify-center">
                                <div className="w-24 h-4 bg-black rounded-b-xl" />
                            </div>

                            <div className="h-full w-full bg-slate-50 overflow-hidden relative">
                                {/* App Header */}
                                <div className="bg-primary p-6 pt-12 pb-8 text-white">
                                    <p className="text-xs text-accent uppercase tracking-wider mb-1">Welcome back</p>
                                    <h3 className="text-xl font-heading font-bold">Mr. Investor</h3>
                                    <p className="text-xs text-white/60 mt-2">Plot #42, Coorg Estate</p>
                                </div>

                                {/* App Content */}
                                <div className="p-4 space-y-4">
                                    {/* Status Card */}
                                    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-semibold text-slate-500">Plantation Health</span>
                                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Optimal</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full w-[92%] bg-emerald-500" />
                                        </div>
                                    </div>

                                    {/* Camera Feed Placeholder */}
                                    <div className="h-32 bg-slate-800 rounded-xl relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-bf436c4b26c6?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-80" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                                                <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-2 left-3 text-[10px] text-white font-mono">LIVE FEED • CAM 01</div>
                                    </div>

                                    {/* Growth Chart Placeholder */}
                                    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                                        <p className="text-xs font-semibold text-slate-500 mb-3">Sandalwood Girth (cm)</p>
                                        <div className="flex items-end gap-1 h-16 justify-between px-2">
                                            {[40, 45, 55, 62, 68, 75].map((h, i) => (
                                                <div key={i} className="w-6 bg-accent/80 rounded-t-sm" style={{ height: `${h}%` }} />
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
