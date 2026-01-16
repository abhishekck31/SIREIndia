import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import HeroSection from "@/components/ui/hero-section-9";
import { ValueMatrix } from "@/components/sections/ValueMatrix";
import { TransparencyEngine } from "@/components/sections/TransparencyEngine";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { HardHat, Anchor, Shield } from "lucide-react";

export default function Home() {
  const heroContent = {
    title: (
      <>
        Build Your Legacy on <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 italic font-serif">
          Solid Ground.
        </span>
      </>
    ),
    subtitle: "India’s First Managed Farmland Portfolio Backed by 20 Years of Civil Infrastructure Excellence.",
    actions: [
      {
        text: "Explore Our Reserves",
        href: "/collections/sandalwood",
        variant: "default" as const,
        className: "bg-primary text-white hover:bg-primary/90 px-8 py-6 rounded-full font-bold uppercase tracking-widest text-xs h-auto"
      },
      {
        text: "2026 Wealth Report",
        href: "/knowledge-hub/legal-guide",
        variant: "outline" as const,
        className: "border-black text-black hover:bg-black hover:text-white px-8 py-6 rounded-full font-bold uppercase tracking-widest text-xs h-auto"
      },
    ],
    stats: [
      {
        value: "20 Yrs",
        label: "Infra Pedigree",
        icon: <HardHat className="h-5 w-5 text-primary" />,
      },
      {
        value: "Managed",
        label: "Eco-Assets",
        icon: <Anchor className="h-5 w-5 text-primary" />,
      },
      {
        value: "Institutional",
        label: "Transparency",
        icon: <Shield className="h-5 w-5 text-primary" />
      }
    ],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop", // Lush farmland
      "https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=2000&auto=format&fit=crop", // Heavy Equipment / Infrastructure
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop", // Coffee beans/estate
    ]
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection {...heroContent} />

      <TransparencyEngine />

      <ValueMatrix />

      <DashboardPreview />

      {/* Featured Portfolios Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">The Collections</h2>
              <p className="text-3xl md:text-5xl font-bold font-heading text-slate-900 tracking-tight">
                Featured Portfolios
              </p>
            </div>
            <p className="text-slate-500 max-w-md font-light text-lg">
              Strategically managed assets intercropped for maximum biological yield and capital appreciation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sandalwood */}
            <div className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1622383529984-60c705096576?q=80&w=2000&auto=format&fit=crop"
                  alt="Sandalwood"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white font-heading mb-2">Sree Chandana Woods</h3>
                  <p className="text-white/80 text-sm font-light">The Red Gold Reserve. High-yield Santalum album plantation.</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">Timber Class</span>
                  <span className="text-xs font-bold text-slate-400">Gauribidanur Belt</span>
                </div>
                <button className="w-full py-4 rounded-xl border border-black font-bold text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  Analyze ROI
                </button>
              </div>
            </div>

            {/* Coffee */}
            <div className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2000&auto=format&fit=crop"
                  alt="Coffee Estate"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white font-heading mb-2">Coorg Mist Heights</h3>
                  <p className="text-white/80 text-sm font-light">The Planter’s Life. Arabica coffee intercropped with Pepper.</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">Productive Estate</span>
                  <span className="text-xs font-bold text-slate-400">Western Ghats</span>
                </div>
                <button className="w-full py-4 rounded-xl border border-black font-bold text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  Experience Lifestyle
                </button>
              </div>
            </div>

            {/* Hybrid */}
            <div className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2000&auto=format&fit=crop"
                  alt="Eco Township"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white font-heading mb-2">Green Infra Township</h3>
                  <p className="text-white/80 text-sm font-light">Sustainable living zones with integrated organic farming.</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">Hybrid Living</span>
                  <span className="text-xs font-bold text-slate-400">Greater Bangalore</span>
                </div>
                <button className="w-full py-4 rounded-xl border border-black font-bold text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  View Masterplan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
