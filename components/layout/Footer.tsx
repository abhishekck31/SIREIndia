"use client";

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { MinimalFooter } from "@/components/ui/minimal-footer";
import {
    OFFICES_SECTION_HREF,
    PRIMARY_PHONE,
    REGISTERED_OFFICE,
    directionsLink,
    whatsappLink,
} from "@/lib/data/offices";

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
                    // Only room for one address: Registered Office + link to all offices.
                    title: REGISTERED_OFFICE.name,
                    links: [
                        {
                            label: (
                                <span className="block leading-relaxed">
                                    {REGISTERED_OFFICE.addressLines.map((line) => (
                                        <span key={line} className="block">{line}</span>
                                    ))}
                                </span>
                            ),
                            href: directionsLink(REGISTERED_OFFICE),
                        },
                        ...REGISTERED_OFFICE.phones.map((p) => ({ label: p.display, href: p.href })),
                        { label: "All offices & directions →", href: OFFICES_SECTION_HREF },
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
            copyright={`© ${new Date().getFullYear()} SIRE INDIA INFRA TECH. All Rights Reserved.`}
            bottomLinks={[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" }
            ]}
        />
    );
}
