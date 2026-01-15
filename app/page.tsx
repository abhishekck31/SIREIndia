import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/ui/hero-section-9";
import { ScienceDataBlock } from "@/components/sections/ScienceDataBlock";
import { InvestmentCategories } from "@/components/sections/InvestmentCategories";
import { LegalTransparency } from "@/components/sections/LegalTransparency";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { CTASection } from "@/components/sections/CTASection";
import { PlayCircle, Leaf, Map, Sprout } from "lucide-react";

export default function Home() {
  const heroContent = {
    title: (
      <>
        Grow Your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 italic font-serif">
          Legacy
        </span>
      </>
    ),
    subtitle:
      "Own professionally managed sandalwood plantations and coffee estates. Sustainable wealth, secured by land.",
    actions: [
      {
        text: "Explore Collections",
        href: "/farmlands",
        variant: "default" as const,
        className: "rounded-full px-8",
      },
      {
        text: "Our Vision",
        href: "/about",
        variant: "outline" as const,
        className: "rounded-full px-8",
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
