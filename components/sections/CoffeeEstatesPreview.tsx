import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { ArrowRight, Coffee } from "lucide-react";

export function CoffeeEstatesPreview() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background Image Parallax effect could go here */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511537632536-b74c2769373d?q=80&w=2915&auto=format&fit=crop')] bg-cover bg-center fixed-background"
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <SectionWrapper className="relative z-10 py-0 text-white">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="flex-1 w-full lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-accent text-sm font-medium mb-6">
                            <Coffee className="h-4 w-4" />
                            <span>Premium Asset Class</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-6 leading-tight">
                            Own a Slice of <span className="text-accent">Coffee Paradise</span>
                        </h2>
                        <p className="text-lg text-white/80 mb-8 leading-relaxed font-light">
                            Coffee estates offer a unique blend of agricultural income and asset appreciation.
                            Located in ideal climatic regions, our estates are developed with expert guidance and
                            maintained using sustainable farming practices to produce premium grade coffee.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            {[
                                "Regular Income Potential",
                                "Expert Management",
                                "Scenic Holiday Retreat",
                                "High Appreciation Value"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-accent" />
                                    <span className="text-white/90">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Button href="/coffee-estates" variant="primary" className="bg-accent text-primary hover:bg-white hover:text-primary border-none">
                            Explore Coffee Estates
                        </Button>
                    </div>

                    {/* Visual Element */}
                    <div className="flex-1 w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <div className="relative p-6 border border-white/20 bg-white/5 backdrop-blur-md rounded-2xl max-w-md">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="text-5xl font-heading text-accent">24%</div>
                                <div className="text-sm text-white/70 pt-2">Average annual appreciation in premium coffee estate regions over the last decade.</div>
                            </div>
                            <div className="h-px w-full bg-white/10 mb-6" />
                            <p className="italic text-white/80 text-sm">
                                "Investing in a coffee estate is not just about owning land; it's about owning a lifestyle and a legacy."
                            </p>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
