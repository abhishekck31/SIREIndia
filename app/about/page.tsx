import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CTASection } from "@/components/sections/CTASection";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background text-slate-800">
            <Navbar />

            {/* Hero */}
            <div className="relative pt-32 pb-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary/95 z-10" />
                <div
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599388169123-5e92be769062?q=80&w=2938&auto=format&fit=crop')] bg-cover bg-center"
                />
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-center relative z-20">
                    <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-8 drop-shadow-xl">
                        Guardians of <br /> <span className="text-accent italic">Wealth & Earth</span>
                    </h1>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-lg">
                        Bridging the gap between institutional-grade agricultural assets and private wealth.
                        A legacy of trust, sustainability, and scientific rigour.
                    </p>
                </div>
            </div>

            <SectionWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <SectionHeading
                            title="Our Vision"
                            subtitle="To be India's most trusted partner for managed agricultural investments."
                        />
                        <div className="space-y-6 text-slate-700 text-lg leading-relaxed font-light">
                            <p>
                                At SIRE India, we believe that land is the only asset that truly lasts. However, true value is unlocked only through professional management and scientific stewardship.
                            </p>
                            <p>
                                Our vision is to empower meaningful ownership. We create thriving ecosystems where sandalwood plantations and coffee estates flourish under expert care, providing our investors with not just financial returns, but a tangible connection to nature and a legacy for their children.
                            </p>
                        </div>
                    </div>
                    <div className="relative h-[500px] w-full bg-slate-100 rounded-none overflow-hidden shadow-2xl border-8 border-white">
                        <div
                            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533158326339-dae88f76e9c8?q=80&w=2938&auto=format&fit=crop')] bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Expertise Section */}
            <SectionWrapper className="bg-white">
                <SectionHeading
                    title="The Human Expertise"
                    subtitle="Data-driven farming requires a world-class team."
                    centered
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    {[
                        {
                            role: "Chief Agronomist",
                            desc: "Specialist in silviculture and soil nutrition."
                        },
                        {
                            role: "Hydro-Geologist",
                            desc: "Expert in water table management and aquifers."
                        },
                        {
                            role: "Legal Advisor",
                            desc: "Ensures 100% compliance and clear titles."
                        }
                    ].map((item, i) => (
                        <div key={i} className="bg-background p-10 border border-slate-100 text-center hover:shadow-xl transition-shadow duration-300">
                            <div className="h-20 w-20 mx-auto bg-slate-200 rounded-full mb-6" /> {/* Avatar Placeholder */}
                            <h3 className="font-heading font-bold text-xl text-primary mb-2">{item.role}</h3>
                            <p className="text-slate-600 font-light">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <div className="bg-primary/5 py-24">
                <SectionWrapper className="py-0">
                    <div className="text-center max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold font-heading text-primary mb-8">Commitment to Sustainability</h2>
                        <p className="text-xl text-slate-700 leading-relaxed font-light mb-10">
                            Every project we undertake is rigorously evaluated for its environmental impact. We employ drip irrigation, organic fertilizers, and permaculture principles to ensure that our farming improves the land rather than depleting it.
                        </p>
                    </div>
                </SectionWrapper>
            </div>

            <CTASection />
            <Footer />
        </main>
    );
}
