import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/ui/hero-section-9";
import { ValueMatrix } from "@/components/sections/ValueMatrix";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { TransparencyEngine } from "@/components/sections/TransparencyEngine";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { TrustBar } from "@/components/sections/TrustBar";
import { LifestyleCanvas } from "@/components/sections/LifestyleCanvas";
import { ParallaxScroll } from "@/components/ui/parallax-scroll";
import { HardHat, Anchor, Shield, FileCheck, TrendingUp } from "lucide-react";
import { ConnectivityMap } from "@/components/ui/map";
import { ThreeDTestimonials } from "@/components/ui/3d-testimonials";

export default function Home() {
  const heroContent = {
    title: (
      <>
        King-Sized Farm <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 italic font-serif">
          Villa Plots.
        </span>
      </>
    ),
    subtitle: "A sanctuary to arrive, unwind, and reclaim life’s rhythm. Managed food forests near Bangalore with 100% Tax-Free Agricultural Income.",
    actions: [
      {
        text: "Download Brochure",
        href: "/knowledge-hub/legal-guide",
        variant: "default" as const,
        className: "bg-primary text-white hover:bg-primary/90 px-8 py-6 rounded-full font-bold uppercase tracking-widest text-xs h-auto"
      },
      {
        text: "Book a Farm Tour",
        href: "/contact",
        variant: "outline" as const,
        className: "border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-6 rounded-full font-bold uppercase tracking-widest text-xs h-auto bg-transparent"
      },
    ],
    stats: [
      {
        value: "₹795/sq.ft",
        label: "Launch Price",
        icon: <FileCheck className="h-5 w-5 text-primary" />,
      },
      {
        value: "50 Mins",
        label: "From Airport",
        icon: <Anchor className="h-5 w-5 text-primary" />,
      },
      {
        value: "₹1.8 Cr",
        label: "Proj. ROI",
        icon: <TrendingUp className="h-5 w-5 text-primary" />
      },
      {
        value: "Freehold",
        label: "Clear Title",
        icon: <Shield className="h-5 w-5 text-primary" />
      }
    ],
    image: "/hero-farmland.png"
  };

  return (
    <main className="min-h-screen bg-slate-100/50">
      <Navbar />
      <HeroSection {...heroContent} />

      {/* TrustBar acting as a bridge */}
      <div className="-mt-12 relative z-20 mx-auto max-w-6xl px-4">
        <div className="rounded-[2rem] overflow-hidden shadow-2xl">
          <TrustBar />
        </div>
      </div>

      <SectionWrapper variant="default" className="pt-32 pb-10" overlap={false}>
        <TransparencyEngine />
      </SectionWrapper>

      <SectionWrapper variant="light" rounded="both" className="my-10 shadow-sm" overlap={false}>
        <ValueMatrix />
      </SectionWrapper>

      <SectionWrapper variant="dark" rounded="top" className="pb-0" overlap={true}>
        <DashboardPreview />
      </SectionWrapper>

      <div className="py-20 bg-slate-950 px-4">
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-center text-white mb-10">
          Our <span className="text-emerald-500">Living Assets</span>
        </h2>
        <ParallaxScroll
          images={[
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2600",
            "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2600",
            "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=2600",
            "https://images.unsplash.com/photo-1511537632536-b7a4896848a5?q=80&w=2600",
            "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?q=80&w=2600",
            "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=2600",
            "https://images.unsplash.com/photo-1501854140884-074cf2b21d25?q=80&w=2600",
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2600",
            "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2600",
          ]}
          className="h-[50rem] w-full"
        />
      </div>

      <SectionWrapper variant="dark" rounded="none" className="py-20 bg-slate-950 border-t border-white/5" overlap={false}>
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">Karnataka Managed Farmland Network</h2>
          <p className="text-slate-400">Strategically connected ecosystems from the Western Ghats to the Coastal Belt.</p>
        </div>
        <div className="h-[30rem] w-full max-w-5xl mx-auto">
          <ConnectivityMap
            dots={[
              { start: { lat: 12.9716, lng: 77.5946 }, end: { lat: 12.9141, lng: 74.8560 } }, // Blr -> Mangalore
              { start: { lat: 13.0072, lng: 76.0960 }, end: { lat: 13.3409, lng: 74.7421 } }, // Hassan -> Udupi
              { start: { lat: 12.2958, lng: 76.6394 }, end: { lat: 12.9141, lng: 74.8560 } }, // Mysore -> Mangalore
              { start: { lat: 13.9299, lng: 75.5681 }, end: { lat: 14.8200, lng: 74.1200 } }, // Shimoga -> Karwar
              { start: { lat: 12.9716, lng: 77.5946 }, end: { lat: 13.0072, lng: 76.0960 } }, // Blr -> Hassan
            ]}
            lineColor="#10b981"
          />
        </div>
      </SectionWrapper>

      {/* Full bleed visually but contained inside flow */}
      <div className="bg-slate-900">
        <LifestyleCanvas />
      </div>

      <ThreeDTestimonials />

      <Footer />
    </main>
  );
}
