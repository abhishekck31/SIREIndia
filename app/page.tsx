"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Marquee } from "@/components/ui/marquee";
import { HorizontalScroll } from "@/components/ui/horizontal-scroll"; // Import added
import { SandalwoodSection } from "@/components/home/SandalwoodSection";
import { CoffeeSection } from "@/components/home/CoffeeSection";
import { LayoutsSection } from "@/components/home/LayoutsSection";
import { SectionTransitionCTA } from "@/components/home/SectionTransitionCTA";
import { VisionMissionSection } from "@/components/home/VisionMissionSection";
import { InvestorCTA } from "@/components/home/InvestorCTA";
import { VillageOutletTeaser } from "@/components/home/VillageOutletTeaser";

import { ArrowRight, Sprout } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const galleryImages = [
    "/assets/images/misty-coffee-estate.png",
    "/assets/images/forest-cabin-luxury.png",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=800&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop",
    "/assets/images/coffee-berries-closeup.png",
    "/assets/images/coffee-plantation-drone.png",
    "/assets/images/modern-farmhouse-interior.png",
  ];

  return (
    <main className="min-h-screen bg-neutral-100 text-black font-sans selection:bg-orange-100 selection:text-orange-900 pb-4">
      <Navbar />

      {/* 1. HERO SECTION - Card Logic */}
      <section className="relative rounded-[2.5rem] shadow-sm mx-4 mt-24 mb-4 px-6 overflow-hidden min-h-[calc(100vh-7rem)] flex flex-col justify-center">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/sandalwood-hero-bg.png"
            alt="Sandalwood & Coffee Plantation Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-screen-2xl mx-auto text-center space-y-8 relative z-10 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Own a Slice of
            <span className="block text-white/70">Eternal Nature.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-2xl text-stone-200 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Managed high-yield coffee estates, sandalwood forests, and luxury farm plots.
            A tax-free asset class designed for the modern investor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl max-w-xl mx-auto mt-8 text-left shadow-2xl">
              <span className="inline-block px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
                Upcoming Project
              </span>
              <h3 className="text-3xl font-bold text-white mb-2">Sire Gandha Vana</h3>
              <p className="text-stone-300 text-base mb-6">Sandalwood Plantation, Madhugiri TQ, Tumkur Dist</p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-amber-400 text-sm font-bold uppercase tracking-wider hover:text-amber-300 transition-colors"
              >
                Contact us to know more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <SandalwoodSection />

      <CoffeeSection />
      <LayoutsSection />
      <VisionMissionSection />
      <VillageOutletTeaser />
      <SectionTransitionCTA />

      {/* 3. VISUAL PROOF & GALLERY - Horizontal Scroll Lock */}
      <HorizontalScroll images={galleryImages} />

      {/* 4. SOCIAL PROOF - Black Card */}
      <section className="bg-black text-white rounded-[2.5rem] shadow-lg mx-4 mb-4 py-24 overflow-hidden">
        <div className="container mx-auto px-6 text-center mb-16">
          <h3 className="text-sm font-bold tracking-[0.3em] text-orange-500 uppercase">Client Voices</h3>
        </div>

        <Marquee pauseOnHover reverse className="[--duration:80s]">
          {[
            {
              text: "Buying land with SIRE was seamless. It’s not just an investment; it’s a retreat for my family.",
              author: "Rajesh Mehta",
              role: "Tech Entrepreneur"
            },
            {
              text: "The perfect balance of luxury and agriculture. My kids love visiting the managed farm weekends.",
              author: "Priya Sharma",
              role: "Architect, Bangalore"
            },
            {
              text: "Authentic, transparent, and truly high-end. The best decision I made for my portfolio.",
              author: "Dr. Anand Kumar",
              role: "Cardiologist"
            },
            {
              text: "A sanctuary away from the city chaos. The air quality and green cover are unmatched.",
              author: "Sarah Thomas",
              role: "Creative Director"
            },
            {
              text: "I appreciated the transparency in legalities. The team handled everything from registration to management.",
              author: "Vikram Reddy",
              role: "Investor, Hyderabad"
            },
            {
              text: "Seeing my own coffee plantation grow has been incredibly satisfying. A true legacy asset.",
              author: "Anita Desai",
              role: "Interior Designer"
            },
            {
              text: "Professional management team. specific updates on crop yield and estate maintenance are timely.",
              author: "Karthik N.",
              role: "Software Architect"
            },
            {
              text: "The biophilic design of the club house and cottages is stunning. Nature is truly the luxury here.",
              author: "Elena G.",
              role: "Expat / Consultant"
            }
          ].map((review, i) => (
            <div key={i} className="mx-4 w-[350px] md:w-[450px] bg-neutral-900/50 border border-neutral-800 p-8 rounded-[2rem] hover:bg-neutral-900 transition-colors">
              <div className="flex flex-col h-full justify-between gap-6">
                <blockquote className="text-lg md:text-xl font-light leading-relaxed text-neutral-300">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-600/20 text-orange-500 flex items-center justify-center font-bold text-sm">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <cite className="not-italic font-bold text-base tracking-wide text-white block">{review.author}</cite>
                    <span className="text-neutral-500 text-xs uppercase tracking-wider">{review.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </section>

      {/* 5. FINAL CTA - White Card */}
      <section className="bg-white rounded-[2.5rem] shadow-sm mx-4 mb-4 py-32 px-6 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 opacity-[0.03]">
          <Sprout className="w-96 h-96 text-black" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <h2 className="text-4xl md:text-7xl font-bold text-black tracking-tight">
            Start Your Legacy.
          </h2>
          <p className="text-xl text-neutral-600 font-light max-w-xl mx-auto">
            Secure a piece of earth that serves you today and your generations tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <Link
              href="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-6 rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-lg hover:shadow-orange-200 hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <InvestorCTA />

      <Footer />
    </main>
  );
}
