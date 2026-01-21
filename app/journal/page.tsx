"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Calendar } from "lucide-react";

export default function JournalPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">The Lifestyle</span>
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Life at the <br />
                        <span className="text-primary italic font-serif">Reserve.</span>
                    </h1>
                </div>
            </section>

            {/* Gallery Grid */}
            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Weekend Harvest Festival",
                            date: "Oct 2024",
                            image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=2000&auto=format&fit=crop",
                            category: "Community"
                        },
                        {
                            title: "Mist & Morning Coffee",
                            date: "Sep 2024",
                            image: "https://images.unsplash.com/photo-1447933601403-0c6cb47d9661?q=80&w=2000&auto=format&fit=crop",
                            category: "Lifestyle"
                        },
                        {
                            title: "Plantation Drive 2024",
                            date: "Aug 2024",
                            image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=2000&auto=format&fit=crop",
                            category: "Sustainability"
                        },
                        {
                            title: "Yoga by the Lake",
                            date: "July 2024",
                            image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2000&auto=format&fit=crop",
                            category: "Wellness"
                        },
                        {
                            title: "Farm-to-Table Dinner",
                            date: "June 2024",
                            image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=2000&auto=format&fit=crop",
                            category: "Culinary"
                        },
                        {
                            title: "Star Gazing Night",
                            date: "May 2024",
                            image: "https://images.unsplash.com/photo-1519681393798-38e43269d499?q=80&w=2000&auto=format&fit=crop",
                            category: "Event"
                        },
                    ].map((item, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-4 relative">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900">
                                    {item.category}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
                                <Calendar className="h-3 w-3" />
                                {item.date}
                            </div>
                            <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
