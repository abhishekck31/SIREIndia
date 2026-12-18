"use client";

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { MinimalFooter } from "@/components/ui/minimal-footer";
import { OFFICES, PRIMARY_PHONE, directionsLink, whatsappLink } from "@/lib/data/offices";

export function Footer() {
    const socialItems = [
        { icon: <Facebook className="h-6 w-6" />, label: "Facebook", onClick: () => window.open("https://facebook.com", "_blank") },
        { icon: <Instagram className="h-6 w-6" />, label: "Instagram", onClick: () => window.open("https://instagram.com", "_blank") },
        { icon: <Linkedin className="h-6 w-6" />, label: "LinkedIn", onClick: () => window.open("https://linkedin.com", "_blank") },
        { icon: <Twitter className="h-6 w-6" />, label: "Twitter", onClick: () => window.open("https://twitter.com", "_blank") },
        { icon: <Youtube className="h-6 w-6" />, label: "YouTube", onClick: () => window.open("https://youtube.com", "_blank") },
    ];

    return (
        <MinimalFooter
            className="bg-slate-950 border-white/5 text-slate-300"
            brandDetails={{
                title: "SIRE INDIA INFRA TECH",
                description: "Redefining agricultural investment through managed farmlands, sandalwood plantations, and premium coffee estates. Secure your legacy with sustainable assets."
            }}
            socials={
                <div className="flex justify-start pt-6">
                    <AnimatedDock
                        items={socialItems}
                        className="bg-white/5 border border-white/10 shadow-lg mx-0"
                        magnification={50}
                        distance={80}
                    />
                </div>
            }
            columns={[
                {
                    title: "Quick Links",
                    links: [
                        { label: "Managed Farmlands", href: "/farmlands" },
                        { label: "Sandalwood Plantations", href: "/sandalwood" },
                        { label: "Coffee Estates", href: "/coffee-estates" },
                        { label: "About Us", href: "/about" },
                        { label: "Contact", href: "/contact" },
                    ]
                },
                {
                    title: "Contact",
                    links: [
                        { label: PRIMARY_PHONE.display, href: PRIMARY_PHONE.href },
                        { label: "WhatsApp us", href: whatsappLink() },
                        { label: "info@sireindia.com", href: "mailto:info@sireindia.com" },
                    ]
                }
            ]}
            extraContent={
                // All three offices, always visible (no click needed).
                <div className="border-t border-white/10 pt-12">
                    <h4 className="font-bold mb-8 text-sm uppercase tracking-wider opacity-90">Our Offices</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {OFFICES.map((office) => (
                            <div key={office.id}>
                                <h5 className="font-bold text-white mb-3">{office.name}</h5>
                                <address className="not-italic text-sm leading-relaxed opacity-70">
                                    {office.addressLines.map((line) => (
                                        <span key={line} className="block">{line}</span>
                                    ))}
                                </address>
                                <ul className="mt-3 space-y-1 text-sm">
                                    {office.phones.map((p) => (
                                        <li key={p.href}>
                                            <a href={p.href} className="opacity-70 hover:opacity-100 hover:text-white transition-all">
                                                {p.display}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={directionsLink(office)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-3 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400"
                                >
                                    Get Directions →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            }
            copyright={`© ${new Date().getFullYear()} SIRE INDIA INFRA TECH. All Rights Reserved.`}
            bottomLinks={[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" }
            ]}
        />
    );
}
