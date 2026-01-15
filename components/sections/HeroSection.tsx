import { Button } from "@/components/ui/button";
import { ChevronDown, PlayCircle } from "lucide-react";

export function HeroSection() {
    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary">
            {/* Immersive Background Layer */}
            <div className="absolute inset-0 z-0">
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 z-10" />

                {/* Dynamic Background Image with Slow Zoom */}
                <div
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center animate-slow-zoom"
                    aria-hidden="true"
                />
            </div>

            {/* Content Layer */}
            <div className="relative z-20 container mx-auto px-4 text-center">
                <div className="flex flex-col items-center animate-fade-in-up">
                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-2 backdrop-blur-md shadow-2xl">
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-xs font-bold text-white tracking-[0.25em] uppercase">
                            Premium Agricultural Assets
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="mb-8 text-5xl md:text-7xl lg:text-[7rem] font-bold font-heading leading-[1.05] text-white tracking-tight drop-shadow-2xl">
                        Grow Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/70 italic font-serif">Legacy</span>
                    </h1>

                    {/* Subheadline section */}
                    <p className="mb-12 text-lg md:text-2xl text-white/90 leading-relaxed max-w-2xl mx-auto font-light drop-shadow-lg opacity-90">
                        Own professionally managed sandalwood plantations and coffee estates.
                        Sustainable wealth, secured by land.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto sm:max-w-none justify-center">
                        <Button
                            href="/farmlands"
                            size="lg"
                            className="bg-white text-primary hover:bg-emerald-50 text-lg h-16 px-10 rounded-full font-medium transition-transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] border-none"
                        >
                            Explore Collections
                        </Button>
                        <Button
                            href="/about"
                            size="lg"
                            variant="outline"
                            className="border-white/40 text-white hover:bg-white/10 hover:border-white text-lg h-16 px-10 rounded-full font-light backdrop-blur-sm flex items-center gap-3 transition-all"
                        >
                            <PlayCircle className="h-5 w-5" />
                            <span>Our Vision</span>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] text-white uppercase tracking-widest font-medium">Scroll</span>
                    <ChevronDown className="h-6 w-6 text-white" />
                </div>
            </div>
        </div>
    );
}
