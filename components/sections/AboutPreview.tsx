import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";

export function AboutPreview() {
    return (
        <SectionWrapper className="bg-background">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Text Content */}
                <div>
                    <SectionHeading
                        title="Redefining Agricultural Investments"
                        subtitle="A legacy of trust, sustainability, and growth."
                        className="mb-8"
                    />
                    <div className="space-y-6 text-slate-700 leading-relaxed text-lg font-light">
                        <p>
                            We specialize in offering thoughtfully developed managed farmlands and coffee estates that combine nature, professional farm management, and long-term value creation.
                        </p>
                        <p>
                            Our projects are designed for high-net-worth investors seeking stable returns, legally clear land ownership, and the joy of a sustainable retreat. From soil testing to harvest, we handle it all.
                        </p>
                    </div>
                    <div className="mt-10">
                        <Button href="/about" variant="outline" className="text-primary border-primary hover:bg-primary hover:text-white">
                            Read Our Vision
                        </Button>
                    </div>
                </div>

                {/* Image Placeholder */}
                <div className="relative h-[500px] w-full bg-slate-100 rounded-xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-slate-200" />
                    {/* Placeholder Image */}
                    <div
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-bf436c4b26c6?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 hover:scale-105"
                        aria-hidden="true"
                    />
                    {/* Decorative frame */}
                    <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/30 rounded-lg pointer-events-none" />
                </div>
            </div>
        </SectionWrapper>
    );
}
