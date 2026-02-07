"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const TrustFooter = () => {
    return (
        <section className="bg-emerald-950 text-white pt-24 pb-12 rounded-t-[3rem] mt-8">
            <div className="container mx-auto px-4">

                {/* CTA Section */}
                <div className="text-center max-w-4xl mx-auto mb-20 space-y-8">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                        Invest in Land. <br />
                        <span className="text-emerald-400">Invest in Happiness.</span>
                    </h2>
                    <p className="text-lg text-emerald-200/80 max-w-xl mx-auto">
                        Join hundreds of happy families who have secured their legacy with SIRE INDIA INFRA TECH.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="bg-white text-emerald-950 hover:bg-emerald-50 w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-full"
                        >
                            <Link href="tel:+918880839766">
                                <Phone className="mr-2 h-5 w-5" /> Call Now
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-full border-none"
                        >
                            <Link href="https://wa.me/918880839766" target="_blank">
                                <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Now
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="h-px w-full bg-white/10 mb-16"></div>

                {/* Info Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div>
                        <h4 className="font-bold text-emerald-400 mb-4 uppercase tracking-wider text-sm">Regional Office</h4>
                        <p className="text-stone-300 text-sm leading-relaxed">
                            36/6, Veerabhadreshwara Complex,<br />
                            Byandahalli Village, Dasanapura Hobli,<br />
                            Bengaluru-562130
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-emerald-400 mb-4 uppercase tracking-wider text-sm">Branch Office</h4>
                        <p className="text-stone-300 text-sm leading-relaxed">
                            Ground Floor, Srirama Layout,<br />
                            Opp IOC Petrol Bunk, Chandapur Road,<br />
                            Anekal-562106
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-emerald-400 mb-4 uppercase tracking-wider text-sm">Contact</h4>
                        <ul className="space-y-2 text-stone-300 text-sm">
                            <li>+91 88808 39766</li>
                            <li>info@sireindia.com</li>
                            <li>www.sireindia.com</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-emerald-400 mb-4 uppercase tracking-wider text-sm">Disclaimer</h4>
                        <p className="text-stone-400 text-xs leading-relaxed">
                            Managed farmland returns are subject to detailed farming agreements. All farming practices follow government compliance norms.
                        </p>
                    </div>
                </div>

                <div className="text-center text-emerald-900/40 text-sm font-bold uppercase tracking-widest">
                    SIRE INDIA INFRA TECH © {new Date().getFullYear()}
                </div>

            </div>
        </section>
    );
};
