"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <div className="relative pt-32 pb-24 bg-primary">
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-center">
                    <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
                        Start Your Journey
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                        We invite you to experience our estates firsthand. Schedule a private site visit.
                    </p>
                </div>
            </div>

            <SectionWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold font-heading text-primary mb-10">Private Client Services</h2>

                        <div className="space-y-10">
                            <div className="flex gap-6">
                                <div className="h-10 w-10 border border-primary/20 flex items-center justify-center text-primary shrink-0 rounded-full mt-1">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-primary mb-2">Corporate Office</h3>
                                    <p className="text-slate-600 font-light leading-relaxed text-lg">
                                        #42, Prestige Tower, Residency Road,<br />
                                        Bangalore, Karnataka, India - 560025
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="h-10 w-10 border border-primary/20 flex items-center justify-center text-primary shrink-0 rounded-full mt-1">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-primary mb-2">Concierge Desk</h3>
                                    <p className="text-slate-600 font-light text-lg">
                                        +91 99999 99999
                                    </p>
                                    <p className="text-sm text-slate-400 mt-1">Mon-Sat, 9am - 7pm IST</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="h-10 w-10 border border-primary/20 flex items-center justify-center text-primary shrink-0 rounded-full mt-1">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-heading font-bold text-xl text-primary mb-2">Email</h3>
                                    <p className="text-slate-600 font-light text-lg">
                                        invest@sireindia.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-10 shadow-2xl border-t-4 border-accent">
                        <h2 className="text-2xl font-bold font-heading text-primary mb-8">Request Portfolio</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary uppercase tracking-wider">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-accent transition-colors" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary uppercase tracking-wider">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Interest</label>
                                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-accent transition-colors">
                                    <option>Sandalwood Reserves</option>
                                    <option>Managed Farmlands</option>
                                    <option>Coffee Estates</option>
                                    <option>Schedule Site Visit</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Message</label>
                                <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-accent transition-colors h-32" placeholder="I am interested in long-term asset appreciation..."></textarea>
                            </div>

                            <Button className="w-full bg-primary text-white hover:bg-primary/90 py-6 text-lg tracking-wide uppercase font-medium rounded-none">
                                Submit Request
                            </Button>
                        </form>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
