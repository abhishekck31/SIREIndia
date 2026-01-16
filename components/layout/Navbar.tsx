"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
    {
        name: "Legacy",
        href: "#",
        dropdown: [
            { name: "Our Origins", href: "/legacy" },
            { name: "The Engineering Advantage", href: "/legacy#advantage" },
            { name: "Leadership", href: "/legacy#leadership" },
        ]
    },
    {
        name: "Collections",
        href: "#",
        dropdown: [
            { name: "Sandalwood Reserves", href: "/collections/sandalwood" },
            { name: "Coffee Estates", href: "/collections/coffee" },
            { name: "Eco-Townships", href: "/collections/eco-townships" },
        ]
    },
    {
        name: "Analysis",
        href: "#",
        dropdown: [
            { name: "Why Managed Farmland?", href: "/analysis/why-farmland" },
            { name: "Sandalwood Economics", href: "/analysis/economics" },
            { name: "50:50 Revenue Model", href: "/analysis/revenue-model" },
        ]
    },
    { name: "Experience", href: "/journal" },
    { name: "Knowledge Hub", href: "/knowledge-hub" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
            <div
                className={cn(
                    "mx-auto transition-all duration-500 rounded-b-2xl md:rounded-b-[2rem] px-6 md:px-10",
                    "bg-background/95 backdrop-blur-md border border-black shadow-sm",
                    scrolled
                        ? "py-2 max-w-[95%] mt-2 shadow-md border-black"
                        : "py-3 max-w-7xl mt-0"
                )}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="z-50">
                        <div className="relative h-10 w-auto aspect-[3/1]">
                            <Image
                                src="/SIRELOGO.JPG"
                                alt="SIRE India Logo"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative group"
                                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "text-[10px] xl:text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 relative py-2 flex items-center gap-1",
                                        "text-foreground/80 hover:text-primary"
                                    )}
                                >
                                    {link.name}
                                    {link.dropdown && <span className="text-[8px] opacity-50">▼</span>}
                                </Link>

                                {link.dropdown && activeDropdown === link.name && (
                                    <div className="absolute top-full left-0 w-64 bg-white border border-black rounded-xl shadow-xl py-4 z-50 animate-in fade-in slide-in-from-top-2">
                                        {link.dropdown.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="block px-6 py-2 text-xs font-semibold text-foreground/70 hover:text-primary hover:bg-slate-50 transition-colors"
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <Button
                            href="/contact"
                            className={cn(
                                "rounded-full px-6 h-9 font-bold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5",
                                "bg-primary text-primary-foreground hover:bg-primary/95 text-[10px] uppercase"
                            )}
                        >
                            Enquire Now
                        </Button>
                    </nav>

                    {/* Mobile Menu Button - Prominent for UX */}
                    <button
                        className="xl:hidden z-50 text-foreground p-2 -mr-2 bg-slate-50 border border-black/10 rounded-lg hover:bg-slate-100 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-background z-[100] transition-transform duration-500 ease-out xl:hidden flex flex-col",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                {/* Dedicated Mobile Header with Close Action */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-black/10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Explore Menu</span>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg active:scale-95 transition-transform"
                    >
                        <span>Close</span>
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-8 pt-8 pb-20">
                    <nav className="flex flex-col gap-8">
                        {navLinks.map((link) => (
                            <div key={link.name} className="space-y-4">
                                <div className="text-[10px] font-bold tracking-widest uppercase text-primary/40 border-b border-black/5 pb-1">
                                    {link.name}
                                </div>
                                <div className="grid grid-cols-1 gap-5 pl-4">
                                    {link.dropdown ? link.dropdown.map((sub) => (
                                        <Link
                                            key={sub.name}
                                            href={sub.href}
                                            className="text-xl font-heading font-bold text-slate-900 active:text-primary transition-colors"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {sub.name}
                                        </Link>
                                    )) : (
                                        <Link
                                            href={link.href}
                                            className="text-xl font-heading font-bold text-slate-900 active:text-primary transition-colors"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                        <div className="pt-8 mt-4 border-t border-black/5">
                            <Button
                                href="/contact"
                                size="lg"
                                className="bg-primary text-white hover:bg-primary/90 rounded-full w-full py-7 uppercase tracking-widest font-bold shadow-xl text-xs"
                                onClick={() => setIsOpen(false)}
                            >
                                Enquire Now
                            </Button>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
