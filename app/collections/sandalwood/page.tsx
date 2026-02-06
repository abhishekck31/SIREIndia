import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { PreLaunchOffer } from "@/components/home/PreLaunchOffer";
import { WhySandalwood } from "@/components/home/WhySandalwood";
import { ReturnsTimeline } from "@/components/home/ReturnsTimeline";
import { InvestmentDetails } from "@/components/home/InvestmentDetails";
import { MasterPlan } from "@/components/home/MasterPlan";
import { AmenitiesAndHighlights } from "@/components/home/Amenities";
import { TrustFooter } from "@/components/home/TrustFooter";

export default function SandalwoodPage() {
    return (
        <main className="min-h-screen bg-neutral-100 font-sans selection:bg-orange-100 selection:text-orange-900">
            <Navbar />

            {/* 1. Hero Section */}
            <HeroSection />

            {/* 2. Pre-Launch Offer */}
            <PreLaunchOffer />

            {/* 3. Why Sandalwood */}
            <WhySandalwood />

            {/* 4. How Returns Are Generated */}
            <ReturnsTimeline />

            {/* 5. ROI & Returns */}
            <InvestmentDetails />

            {/* 6. Master Plan & Location */}
            <MasterPlan />

            {/* 7. Amenities & Highlights */}
            <AmenitiesAndHighlights />

            {/* 8. Trust & Legal Footer */}
            <TrustFooter />

            {/* Main Global Footer (Optional, might be redundant with Trust Footer but keeping for consistency if needed, or we can hide it for this specific landing page feel) */}
            {/* <Footer />  -- Commenting out standard footer as TrustFooter serves the purpose for this landing page */}
        </main>
    );
}
