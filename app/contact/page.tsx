"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background text-slate-900">
            <Navbar />

            {/* Hero */}
            <section className="pt-40 pb-20 bg-slate-900 text-white">
                <div className="container mx-auto px-6 max-w-7xl text-center">
                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
                        Begin Your <br />
                        <span className="text-primary italic font-serif">Legacy.</span>
                    </h1>
                    <p className="text-white/70 max-w-2xl mx-auto font-light">
                        Schedule a private site visit or speak to our investment advisors about current availability.
                    </p>
                </div>
            </section>

            <SectionWrapper className="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold font-heading mb-8">Get in Touch</h2>
                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Regional Office</h4>
                                    <p className="text-slate-600 leading-relaxed max-w-xs mb-4">
                                        36/6, Veerabhadreshwara Complex, Kadabagere Post, Dasanapura Hobli, Bangalore 562130
                                    </p>
                                    <h4 className="font-bold text-lg mb-1">Branch Office</h4>
                                    <p className="text-slate-600 leading-relaxed max-w-xs">
                                        Ground Floor, Sri Ram Layout, Anekal, Opp Indian Oil Petrol Bunk, Chandapura to Anekal Main Road, Near Vijaya Nursing Home, Anekal Taluk, Bangalore - 562106
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        <span className="font-bold text-xs uppercase tracking-wider text-slate-400">Regional:</span><br />
                                        +91 88808 39766 (WhatsApp)<br />
                                        +91 99453 19231<br />
                                        +91 63666 18456<br />
                                        +91 90087 51005<br />
                                        <span className="font-bold text-xs uppercase tracking-wider text-slate-400 mt-2 block">Branch:</span>
                                        +91 90366 20558
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Email</h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        info@sireindia.com<br />
                                        invest@sireindia.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Clock className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Office Hours</h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        Mon - Sat: 10:00 AM - 6:00 PM<br />
                                        Sun: Site Visits Only (By Appt)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100">
                        <h3 className="text-2xl font-bold font-heading mb-6">Request Callback</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="+91 99999 99999" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Interest</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white">
                                    <option>Sandalwood Investment</option>
                                    <option>General Enquiry</option>
                                    <option>Schedule Site Visit</option>
                                </select>
                            </div>

                            <button className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-primary transition-colors">
                                Submit Request
                            </button>
                        </form>
                    </div>
                </div>
            </SectionWrapper>

            <Footer />
        </main>
    );
}
