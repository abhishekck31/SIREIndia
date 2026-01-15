import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CTASection } from "@/components/sections/CTASection";
import { Check, ShieldCheck, Sprout, Tractor } from "lucide-react";
import { LegalTransparency } from "@/components/sections/LegalTransparency";

export default function FarmlandsPage() {
    return (
        <main className="min-h-screen bg-background text-slate-800">
            <Navbar />

            {/* Hero */}
            <div className="relative pt-32 pb-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/50 to-primary/90" />

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading text-white mb-8">
                        Managed Farmlands <br /> <span className="text-accent italic">&</span> Sandalwood Reserves
                    </h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed">
                        Secure, high-value <span className="text-accent">agricultural asset management in India</span>.
                        Designed for biological compounding and intergenerational wealth.
                    </p>
                </div>
            </div>

            {/* Managed Farmlands Section (Emotional Hook) */}
            <div id="managed" className="bg-white">
                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1">
                            <SectionHeading
                                title="Your Private Sanctuary"
                                subtitle="Professionally Managed. 100% Hassle-Free."
                                className="mb-8"
                            />
                            <div className="space-y-6 text-slate-700 text-lg leading-relaxed font-light mb-10">
                                <p>
                                    Imagine owning a productive farm without the toil. Our <strong>Managed Farmland near Bangalore</strong> and Hyderabad offers you the "Weekend Farmer" lifestyle. You own the land, the trees, and the retreat; we handle the soil, the security, and the science.
                                </p>
                                <p>
                                    This is <strong>green real estate</strong> evolved. A gated community where like-minded investors co-exist with nature, enjoying clear titles, 24/7 security, and the pride of ownership.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-1">
                                        <Tractor className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-lg text-primary mb-1">Co-Farmer Model</h4>
                                        <p className="text-sm text-slate-600 font-light">Community-driven farming with shared resources.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-1">
                                        <ShieldCheck className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-lg text-primary mb-1">Clear Title Farmland</h4>
                                        <p className="text-sm text-slate-600 font-light">100% legally verified ownership records.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 relative h-[600px] w-full bg-slate-100 rounded-none overflow-hidden">
                            <div
                                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605000797499-95a053545e58?q=80&w=2942&auto=format&fit=crop')] bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                    </div>
                </SectionWrapper>
            </div>

            {/* Sandalwood Section (Investment Logic) */}
            <div id="sandalwood" className="bg-background py-20">
                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="relative h-[600px] w-full bg-slate-100 rounded-none overflow-hidden">
                            <div
                                className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                        <div>
                            <SectionHeading
                                title="Plant a Legacy"
                                subtitle="Sandalwood Plantation Investment"
                                className="mb-8"
                            />
                            <div className="space-y-6 text-slate-700 text-lg leading-relaxed font-light mb-10">
                                <p>
                                    Sandalwood is often called "Green Gold" for a reason. usage. It is an asset that biological compounds irrespective of market volatility. We offer <strong>government approved sandalwood projects</strong> designed for security and growth.
                                </p>
                                <p>
                                    This is not a get-rich-quick scheme. It is an <strong>intergenerational wealth asset</strong>. From <strong>legal sandalwood cultivation</strong> permits to precision irrigation, we manage the entire lifecycle of the tree, ensuring maximum heartwood yield over 12-15 years.
                                </p>
                            </div>

                            <div className="bg-white p-8 border border-primary/10 hover:border-accent/50 transition-colors">
                                <h4 className="font-heading font-bold text-xl text-primary mb-4">Investment Highlights</h4>
                                <ul className="space-y-4">
                                    {[
                                        "High global demand vs. limited supply",
                                        "Tax-efficient agricultural income",
                                        "Full plantation insurance coverage",
                                        "Scientific soil management"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-slate-700 font-light">
                                            <Check className="h-5 w-5 text-accent" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>

            <LegalTransparency />

            <CTASection />
            <Footer />
        </main>
    );
}
