"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageRoot, HeroBlock, SectionBlock } from "@/components/ui/layout-primitives";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        interest: "Sandalwood Investment"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `*Legacy Investment Enquiry*\n\n*Name:* ${formData.firstName} ${formData.lastName}\n*Phone:* ${formData.phone}\n*Interest:* ${formData.interest}`;
        const phoneNumber = "916366618456";
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    return (
        <PageRoot>
            <Navbar />

            {/* Hero */}
            <HeroBlock
                title={
                    <>
                        Begin Your <br />
                        <span className="text-orange-600 block mt-2">Legacy.</span>
                    </>
                }
                subtitle="Schedule a private site visit or speak to our investment advisors about current availability."
                className="bg-black text-white"
            />

            {/* Contact Content */}
            <SectionBlock>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-black mb-12">Get in Touch</h2>
                        <div className="space-y-10">
                            {/* Regional Office */}
                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-black">Regional Office</h4>
                                    <p className="text-neutral-500 leading-relaxed max-w-xs mb-6">
                                        36/6, Veerabhadreshwara Complex, Byandahalli Village, Dasanapura Hobli, Bengaluru-562130
                                    </p>
                                    <h4 className="font-bold text-lg mb-2 text-black">Branch Office</h4>
                                    <p className="text-neutral-500 leading-relaxed max-w-xs">
                                        Ground Floor, Srirama Layout, Opp IOC Petrol Bunk, Chandapur Road, Anekal-562106
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-black">Phone</h4>
                                    <div className="text-neutral-500 leading-relaxed space-y-2">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-xs uppercase tracking-wider text-neutral-300">Regional</span>
                                            <span>+91 88808 39766</span>
                                            <span>+91 63666 18456</span>
                                            <span>+91 90087 51005</span>
                                        </div>
                                        <div className="flex flex-col pt-2">
                                            <span className="font-bold text-xs uppercase tracking-wider text-neutral-300">Branch</span>
                                            <span>+91 98457 55602</span>
                                            <span>+91 88808 39766</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-black">Email</h4>
                                    <p className="text-neutral-500 leading-relaxed">
                                        info@sireindia.com<br />
                                        invest@sireindia.com
                                    </p>
                                </div>
                            </div>

                            {/* Hours */}
                            <div className="flex items-start gap-6">
                                <div className="h-12 w-12 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                                    <Clock className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-black">Office Hours</h4>
                                    <p className="text-neutral-500 leading-relaxed">
                                        Mon - Sat: 10:00 AM - 6:00 PM<br />
                                        Sun: Site Visits Only (By Appt)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-neutral-50 p-8 md:p-12 rounded-[2.5rem] border border-neutral-100">
                        <h3 className="text-2xl font-bold tracking-tight text-black mb-8">Request Callback</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 rounded-xl border border-neutral-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none bg-white text-black"
                                        placeholder="John"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 rounded-xl border border-neutral-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none bg-white text-black"
                                        placeholder="Doe"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-4 rounded-xl border border-neutral-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none bg-white text-black"
                                    placeholder="+91 99999 99999"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Interest</label>
                                <div className="relative">
                                    <select
                                        name="interest"
                                        value={formData.interest}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 rounded-xl border border-neutral-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none bg-white text-black appearance-none"
                                    >
                                        <option value="Sandalwood Investment">Sandalwood Investment</option>
                                        <option value="Managed Coffee Estate">Managed Coffee Estate</option>
                                        <option value="General Enquiry">General Enquiry</option>
                                        <option value="Schedule Site Visit">Schedule Site Visit</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                                        ↓
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-black text-white font-bold uppercase tracking-widest py-5 rounded-xl hover:bg-orange-600 transition-colors shadow-lg mt-4">
                                Submit Request
                            </button>
                        </form>
                    </div>
                </div>
            </SectionBlock>

            <Footer />
        </PageRoot>
    );
}
