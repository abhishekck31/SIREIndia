import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/ui/hero-section-9";
import { ValueMatrix } from "@/components/sections/ValueMatrix";
import { TransparencyEngine } from "@/components/sections/TransparencyEngine";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { TrustBar } from "@/components/sections/TrustBar";
import { LifestyleCanvas } from "@/components/sections/LifestyleCanvas";
import { HardHat, Anchor, Shield, FileCheck, TrendingUp } from "lucide-react";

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
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection {...heroContent} />

      <TrustBar />

      <TransparencyEngine />

      <ValueMatrix />

      <DashboardPreview />

      <LifestyleCanvas />

      <Footer />
    </main>
  );
}
