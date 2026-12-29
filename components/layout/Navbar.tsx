"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Leaf, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavLink = {
    name: string;
    href: string;
    dropdown?: { name: string; href: string }[];
    /** Shown with a small leaf mark to stand out (Village Outlet). */
    highlight?: boolean;
};

const navLinks: NavLink[] = [
    {
        name: "Legacy",
        href: "#",
        dropdown: [
            { name: "Our Genesis", href: "/legacy" },
            { name: "Leadership", href: "/legacy#leadership" },
        ]
    },
    {
        name: "Managed Farmlands",
        href: "#",
        dropdown: [
            { name: "The Concept", href: "/managed-farmlands" },
            { name: "Sandalwood Reserves", href: "/collections/sandalwood" },
        ]
    },
    {
        name: "Coffee Estates",
        href: "#",
        dropdown: [
            { name: "The Misty Living", href: "/collections/coffee" },
            { name: "Investment Model", href: "/investment-model" },
        ]
    },
    {
        name: "Urban Living",
        href: "/collections/residential",
    },
    {
        name: "Village Outlet",
        href: "/village-outlet",
        highlight: true,
    },
    {
        name: "Plans",
        href: "#",
        dropdown: [
            { name: "Monthly Income Plan", href: "/#investment-plans" },
            { name: "Card Scheme", href: "/#card-scheme" },
        ]
    },
    { name: "Contact", href: "/contact" },
];

/** The customer portal is open once its address is set (see next.config.js). */
const portalOpen = Boolean(process.env.NEXT_PUBLIC_PORTAL_OPEN);

/** `account` replaces the Login button on the customer's own pages. */
export function Navbar({ account }: { account?: ReactNode }) {
    const login = portalOpen && (
        <Link
            href="/login"
            className="rounded-full bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-[0.1em] px-5 py-2.5 shadow-[0_0_20px_rgba(217,119,6,0.4)] transition-colors"
        >
            Login
        </Link>
    );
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
                    "bg-white/90 backdrop-blur-md border border-black/10 border-t-0 shadow-[0_8px_30px_rgba(0,0,0,0.06)]",
                    scrolled
                        ? "py-2 max-w-[95%] mt-2 border-t rounded-2xl md:rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.10)]"
                        : "py-3 max-w-7xl mt-0"
                )}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    {/* Layout box stays 40px tall (as before) via negative margins,
                        so the header height is unchanged while the logo renders larger. */}
                    <Link href="/" className="z-50 flex items-center" aria-label="SIRE India – Home">
                        <Image
                            src="/images/sire-india-logo.png"
                            alt="SIRE India"
                            width={419}
                            height={325}
                            priority
                            className={cn(
                                "w-auto object-contain transition-all duration-500",
                                "h-11 -my-0.5", // mobile: 44px
                                scrolled ? "md:h-[52px] md:-my-1.5" : "md:h-14 md:-my-2" // desktop: 56px (52px when scrolled)
                            )}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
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
                                        link.highlight
                                            ? "text-[#138A36] hover:text-[#0B5A23]"
                                            : "text-foreground/80 hover:text-primary"
                                    )}
                                >
                                    {link.highlight && <Leaf className="h-3.5 w-3.5" aria-hidden />}
                                    {link.name}
                                    {link.dropdown && <span className="text-[8px] opacity-50">▼</span>}
                                </Link>

                                {link.dropdown && activeDropdown === link.name && (
                                    <div className="absolute top-full left-0 w-64 bg-white border border-black/10 rounded-2xl shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2">
                                        {link.dropdown.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="block px-6 py-2.5 text-xs font-semibold text-foreground/70 hover:text-primary hover:bg-stone-50 transition-colors"
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {account ?? login}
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
                        {(account ?? login) && (
                            <div className="flex" onClick={() => setIsOpen(false)}>{account ?? login}</div>
                        )}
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
