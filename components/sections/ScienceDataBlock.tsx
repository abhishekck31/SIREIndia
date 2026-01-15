import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Droplets, Sprout, Wind, ThermometerSun } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

export function ScienceDataBlock() {
    return (
        <section className="bg-background py-20 border-y border-primary/5">
            <SectionWrapper className="py-0">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="lg:w-1/3">
                        <SectionHeading
                            title="The Science of Growth"
                            subtitle="We don't rely on luck. We rely on data, hydro-geology, and agronomy."
                            className="mb-6"
                        />
                        <p className="text-slate-600 leading-relaxed font-light mb-8">
                            Before a single seed is planted, our team of hydro-geologists and agronomists conduct rigorous testing. We provide every investor with a comprehensive <strong>Soil Health Card</strong> and water table analysis, ensuring that your asset is built on a foundation of scientific truth.
                        </p>
                    </div>

                    <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Metric 1 */}
                        <div className="p-8 bg-white border border-primary/5 rounded-xl hover:shadow-lg transition-all duration-500 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Sprout className="h-5 w-5" />
                                </div>
                                <h4 className="font-heading font-bold text-primary text-lg">Soil Organic Carbon</h4>
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-light text-primary">1.5% - 2.5%</span>
                            </div>
                            <p className="text-sm text-slate-500 font-light">Targeted levels for optimal sandalwood heartwood formation.</p>
                        </div>

                        {/* Metric 2 */}
                        <div className="p-8 bg-white border border-primary/5 rounded-xl hover:shadow-lg transition-all duration-500 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <Droplets className="h-5 w-5" />
                                </div>
                                <h4 className="font-heading font-bold text-primary text-lg">Water Table Depth</h4>
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-light text-primary">Sub-200ft</span>
                            </div>
                            <p className="text-sm text-slate-500 font-light">Ensuring sustainable, year-round irrigation sufficiency.</p>
                        </div>

                        {/* Metric 3 */}
                        <div className="p-8 bg-white border border-primary/5 rounded-xl hover:shadow-lg transition-all duration-500 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                    <Wind className="h-5 w-5" />
                                </div>
                                <h4 className="font-heading font-bold text-primary text-lg">Carbon Sequestration</h4>
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-light text-primary">15-20 tons</span>
                            </div>
                            <p className="text-sm text-slate-500 font-light">Projected annual CO2 offset per acre at maturity.</p>
                        </div>

                        {/* Metric 4 */}
                        <div className="p-8 bg-white border border-primary/5 rounded-xl hover:shadow-lg transition-all duration-500 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                                    <ThermometerSun className="h-5 w-5" />
                                </div>
                                <h4 className="font-heading font-bold text-primary text-lg">Micro-Climate</h4>
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-3xl font-light text-primary">Regulated</span>
                            </div>
                            <p className="text-sm text-slate-500 font-light">Multi-layer canopy design to optimize humidity and temperature.</p>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
