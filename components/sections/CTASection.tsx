import { Button } from "@/components/ui/button";

export function CTASection() {
    return (
        <section className="bg-primary py-24 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl relative z-10 text-center">
                <h2 className="mb-8 text-3xl font-bold font-heading text-white md:text-5xl leading-tight">
                    Start Your Agricultural Investment Journey
                </h2>
                <p className="mb-12 text-lg text-white/80 max-w-2xl mx-auto font-light">
                    Whether you are looking for long-term appreciation or a sustainable retreat, our team is here to guide you to the perfect land asset.
                </p>
                <Button href="/contact" size="lg" variant="primary" className="bg-accent text-primary hover:bg-white hover:text-primary h-14 px-10 text-lg border-none">
                    Talk to Our Team
                </Button>
            </div>
        </section>
    );
}
