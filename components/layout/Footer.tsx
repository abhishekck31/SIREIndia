"use client";

import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { MinimalFooter } from "@/components/ui/minimal-footer";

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
                    title: "Regional Office",
                    links: [
                        {
                            label: <span className="block leading-relaxed">36/6, Veerabhadreshwara Complex, Byandahalli Village, Dasanapura Hobli, Bengaluru-562130</span>,
                            href: "#"
                        },
                        { label: "info@sireindia.com", href: "mailto:info@sireindia.com" },
                        { label: "+91 88808 39766", href: "tel:+918880839766" },
                        { label: "+91 63666 18456", href: "tel:+916366618456" },
                        { label: "+91 90087 51005", href: "tel:+919008751005" },
                    ]
                },
                {
                    title: "Branch Office (Anekal)",
                    links: [
                        {
                            label: <span className="block leading-relaxed">Ground Floor, Srirama Layout, Opp IOC Petrol Bunk, Chandapur Road, Anekal-562106</span>,
                            href: "#"
                        },
                        { label: "+91 98457 55602", href: "tel:+919845755602" },
                        { label: "+91 88808 39766", href: "tel:+918880839766" },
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
