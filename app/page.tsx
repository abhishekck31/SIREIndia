"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Marquee } from "@/components/ui/marquee";
import { HorizontalScroll } from "@/components/ui/horizontal-scroll"; // Import added
import { ArrowRight, Leaf, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const galleryImages = [
    "/assets/images/misty-coffee-estate.png",
    "/assets/images/forest-cabin-luxury.png",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501854140884-074cf2b21d25?q=80&w=800&auto=format&fit=crop",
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
      <section className="relative rounded-[2.5rem] shadow-sm mx-4 mt-24 mb-4 pt-20 pb-20 md:pt-32 md:pb-24 px-6 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/heroimage.png"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-screen-2xl mx-auto text-center space-y-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Own a Slice of
            <span className="block text-white/70">Eternal Nature.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Managed high-yield food forests and luxury farm plots near Bangalore.
            A tax-free asset class designed for the modern investor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link
              href="/collections/coffee"
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-full font-medium text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto text-center shadow-lg hover:shadow-orange-200"
            >
              Explore Collections
            </Link>
            <Link
              href="/contact"
              className="group border border-white/30 hover:border-white text-white px-10 py-5 rounded-full font-medium text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto text-center flex items-center justify-center gap-2 hover:bg-white/10"
            >
              Book Site Visit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST / VALUE PROPOSITION - White Card */}
      <section className="bg-white rounded-[2.5rem] shadow-sm mx-4 mb-4 py-20 px-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              {
                icon: <ShieldCheck strokeWidth={1.5} className="w-8 h-8" />,
                title: "Clear Titles",
                desc: "100% litigations-free land ownership with secure documentation."
              },
              {
                icon: <TrendingUp strokeWidth={1.5} className="w-8 h-8" />,
                title: "High ROI",
                desc: "Projected 15-18% annual appreciation plus tax-free crop income."
              },
              {
                icon: <Leaf strokeWidth={1.5} className="w-8 h-8" />,
                title: "Managed Care",
                desc: "End-to-end estate management by expert agronomists."
              },
              {
                icon: <Sprout strokeWidth={1.5} className="w-8 h-8" />,
                title: "Sustainability",
                desc: "Eco-friendly practices ensuring long-term soil health."
              }
            ].map((item, i) => (
              <div key={i} className="space-y-4 group">
                <div className="bg-neutral-50 w-16 h-16 rounded-2xl flex items-center justify-center text-orange-600 shadow-sm border border-neutral-100 group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-black">{item.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5. ASSET CLASSES SECTION - New Addition */}
      <section className="bg-white rounded-[2.5rem] shadow-sm mx-4 mb-4 py-20 px-6">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Our Asset Classes</h2>
            <p className="text-neutral-500 max-w-2xl mx-auto">
              Diversify your portfolio with high-appreciation land assets managed by experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Coffee Card */}
            <div className="group relative rounded-[2.5rem] overflow-hidden bg-neutral-50 border border-neutral-100">
              <div className="h-64 overflow-hidden">
                <img
                  src="/assets/images/coffee-berries-closeup.png"
                  alt="Coffee Estate"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 md:p-10 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">Managed Coffee Estates</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">
                    Own a lush, productive coffee estate in the heart of the Western Ghats.
                    Enjoy annual yields from premium Arabica/Robusta harvests while the land value appreciates.
                  </p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Location: Sakleshpur & Coorg Belt
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Yield: 12-15% Annual Returns (Internal Rate of Return)
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Bonus: Free Weekend Stays at Estate Resorts
                  </li>
                </ul>
                <Link
                  href="/collections/coffee"
                  className="inline-flex items-center gap-2 text-orange-600 font-bold uppercase tracking-wider text-xs hover:gap-3 transition-all mt-4"
                >
                  View Properties <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Sandalwood Card */}
            <div className="group relative rounded-[2.5rem] overflow-hidden bg-neutral-50 border border-neutral-100">
              <div className="h-64 overflow-hidden">
                <img
                  src="/assets/images/sandalwood-plantation.png"
                  alt="Sandalwood Farm"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 md:p-10 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">Sandalwood Reserves</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">
                    Strategic long-term investment in "Green Gold". Our precision farming methods accelerate heartwood formation, promising exceptional terminal value.
                  </p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Location: Mysore & border regions
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Maturity Period: 12-15 Years
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                    Security: 24/7 Surveillance & Geo-tagging
                  </li>
                </ul>
                <button className="inline-flex items-center gap-2 text-neutral-400 font-bold uppercase tracking-wider text-xs cursor-not-allowed mt-4">
                  Sold Out <span className="text-[10px] bg-neutral-200 text-neutral-500 px-2 py-0.5 rounded ml-2">Waitlist Open</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  "{review.text}"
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

      <Footer />
    </main>
  );
}
