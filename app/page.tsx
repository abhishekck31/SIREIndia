import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/ui/hero-section-9";
import { ScienceDataBlock } from "@/components/sections/ScienceDataBlock";
import { InvestmentCategories } from "@/components/sections/InvestmentCategories";
import { LegalTransparency } from "@/components/sections/LegalTransparency";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CTASection } from "@/components/sections/CTASection";
import { PlayCircle, Leaf, Map, Sprout } from "lucide-react";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { TrustBar } from "@/components/sections/TrustBar";

export default function Home() {
  const heroContent = {
    title: (
      <>
        Own a Legacy. <br />
        Managed by Experts. <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 italic font-serif">
          Enjoyed by You.
        </span>
      </>
    ),
    subtitle:
      "Premium Managed Farmlands, Sandalwood Reserves, and Heritage Coffee Estates. Build wealth that breathes.",
    actions: [
      {
        text: "Request Private Brochure",
        href: "/contact",
        variant: "default" as const,
        className: "rounded-full px-8 py-6 text-lg",
      },
      {
        text: "Explore the Collections",
        href: "/farmlands",
        variant: "outline" as const,
        className: "rounded-full px-8 py-6 text-lg",
        icon: <PlayCircle className="h-5 w-5" />,
      },
    ],
    stats: [
      {
        value: "12+",
        label: "Projects",
        icon: <Leaf className="h-5 w-5 text-primary" />,
      },
      {
        value: "500+",
        label: "Acres Managed",
        icon: <Map className="h-5 w-5 text-primary" />,
      },
      {
        value: "24%",
        label: "Avg. Appreciation",
        icon: <Sprout className="h-5 w-5 text-primary" />
      }
    ],
    images: [
      "https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1625246333195-098801915a13?q=80&w=800&auto=format&fit=crop",
    ],
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection {...heroContent} />

      {/* Trust & Authority */}
      <TrustBar />

      {/* Problem / Solution Hook */}
      <ProblemSolution />

      {/* 1. The Collections (Emotional Hook) */}
      <InvestmentCategories />

      {/* 2. Science Layer (Rational Proof) */}
      <ScienceDataBlock />

      {/* 3. Legal Layer (Trust) */}
      <LegalTransparency />

      {/* 4. Ownership Experience (Lifestyle/Tech) */}
      <DashboardPreview />

      <CTASection />
      <Footer />
    </main>
  );
}
