import { Button } from "@/components/ui/button";

export function CTASection() {
    return (
        <section className="bg-primary py-24 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-[400px] w-[400px] rounded-full bg-secondary/20 blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl relative z-10 text-center">
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-accent text-sm font-semibold tracking-wider uppercase mb-6">
                    Early Bird Access
                </span>
                <h2 className="mb-6 text-3xl font-bold font-heading text-white md:text-5xl leading-tight">
                    Secure Your Legacy Today.
                </h2>
                <p className="mb-10 text-lg text-white/80 max-w-2xl mx-auto font-light">
                    Enter your details to unlock Phase 1 pricing and download the exclusive investment brochure.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button href="/contact" size="lg" className="bg-accent text-primary hover:bg-white hover:text-primary h-14 px-10 text-lg font-bold rounded-full">
                        Unlock Phase 1 Pricing
                    </Button>
                    <Button href="/contact" size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-10 text-lg rounded-full">
                        Book Site Visit
                    </Button>
                </div>
            </div>
        </section>
    );
}
