"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Simple Hero */}
            <div className="relative pt-32 pb-20 bg-background border-b border-border/40">
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-4">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                        Connect with our private client services.
                    </p>
                </div>
            </div>

            <SectionWrapper className="py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {/* Phone */}
                    <div className="flex flex-col items-center text-center p-8 bg-white border border-border/60 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-14 w-14 bg-primary/10 flex items-center justify-center rounded-full text-primary mb-6">
                            <Phone className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-foreground mb-2">Call Us</h3>
                        <a href="tel:+919999999999" className="text-lg text-muted-foreground hover:text-primary transition-colors">
                            +91 99999 99999
                        </a>
                        <span className="text-sm text-muted-foreground/60 mt-1">Mon-Sat, 9am - 7pm IST</span>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col items-center text-center p-8 bg-white border border-border/60 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-14 w-14 bg-primary/10 flex items-center justify-center rounded-full text-primary mb-6">
                            <Mail className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-foreground mb-2">Email Us</h3>
                        <a href="mailto:invest@sireindia.com" className="text-lg text-muted-foreground hover:text-primary transition-colors">
                            invest@sireindia.com
                        </a>
                        <span className="text-sm text-muted-foreground/60 mt-1">For portfolio inquiries</span>
                    </div>

                    {/* Address */}
                    <div className="flex flex-col items-center text-center p-8 bg-white border border-border/60 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-14 w-14 bg-primary/10 flex items-center justify-center rounded-full text-primary mb-6">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-foreground mb-2">Visit Us</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            #42, Prestige Tower,<br />
                            Residency Road,<br />
                            Bangalore, India
                        </p>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
