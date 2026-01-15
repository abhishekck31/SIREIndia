import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CTASection } from "@/components/sections/CTASection";
import { Coffee, Mountain, CloudRain, Sun, Calendar, Clock } from "lucide-react";

export default function CoffeeEstatesPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <div className="relative pt-32 pb-24 bg-secondary overflow-hidden">
                <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1511537632536-b74c2769373d?q=80&w=2915&auto=format&fit=crop')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 mb-6 border border-white/20">
                        <span className="font-medium tracking-[0.2em] uppercase text-xs">Heritage Collection</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold font-heading text-white mb-8 drop-shadow-lg">
                        Live the <br /><span className="text-accent italic">Planter's Life</span>
                    </h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
                        A heritage estate in the Western Ghats. A legacy of misty mornings, premium brews, and timeless appreciation.
                    </p>
                </div>
            </div>

            <SectionWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <SectionHeading
                            title="Coffee Estate for Sale in Coorg"
                            subtitle="More than an asset. It is an identity."
                        />
                        <div className="space-y-6 text-slate-700 text-lg leading-relaxed font-light mb-8">
                            <p>
                                Owning a <strong>luxury plantation home</strong> is about slowing down. It is about waking up to the aroma of your own Arabica beans and walking through acres of emerald green canopies.
                            </p>
                            <p>
                                We present a curated selection of <strong>managed coffee estates</strong> and <strong>bean to cup</strong> investment opportunities. While you enjoy the planter lifestyle whenever you visit, our expert team ensures the estate remains productive and profitable year-round.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border border-primary/10 bg-white">
                                <h4 className="font-bold text-primary mb-1">Yield Management</h4>
                                <p className="text-sm text-slate-500 font-light">Scientific pruning & harvesting.</p>
                            </div>
                            <div className="p-4 border border-primary/10 bg-white">
                                <h4 className="font-bold text-primary mb-1">Hospitality</h4>
                                <p className="text-sm text-slate-500 font-light">Estate maintenance for stays.</p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <img
                                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2942&auto=format&fit=crop"
                                alt="Coffee Berries"
                                className="rounded-none shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="p-6 bg-secondary text-white">
                                <Mountain className="h-8 w-8 text-accent mb-4" />
                                <div className="font-bold font-heading text-2xl mb-1">1000m+</div>
                                <div className="text-sm text-white/70 uppercase tracking-widest">Elevation</div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="p-6 bg-primary text-white">
                                <Calendar className="h-8 w-8 text-white/80 mb-4" />
                                <div className="font-bold font-heading text-2xl mb-1">History</div>
                                <div className="text-sm text-white/70 uppercase tracking-widest">Rich Heritage</div>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1524350876685-274059332603?q=80&w=2942&auto=format&fit=crop"
                                alt="Coffee Estate View"
                                className="rounded-none shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            <SectionWrapper className="bg-white">
                <SectionHeading
                    title="The Investment Logic"
                    subtitle="Why smart money moves to the hills."
                    centered
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto">
                    {[
                        {
                            title: "Bean-to-Cup Revenue",
                            desc: "Annual returns from the sale of premium grade coffee, pepper, and timber thinning. Fully managed sales channels.",
                            icon: Coffee
                        },
                        {
                            title: "Scarcity Value",
                            desc: "Coffee growing regions are geographically limited. As demand rises, the land value of established estates appreciates significantly.",
                            icon: Mountain
                        },
                        {
                            title: "Tax Efficiency",
                            desc: "Agricultural income in India enjoys significant tax benefits, making this a highly efficient vehicle for wealth preservation.",
                            icon: Clock
                        }
                    ].map((item, i) => (
                        <div key={i} className="text-center group">
                            <div className="h-16 w-16 mx-auto bg-primary/5 rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-accent transition-colors duration-500">
                                <item.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold font-heading text-primary mb-4">{item.title}</h3>
                            <p className="text-slate-600 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <CTASection />
            <Footer />
        </main>
    );
}
