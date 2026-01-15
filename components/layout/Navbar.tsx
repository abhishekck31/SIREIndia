"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Managed Farmlands", href: "/farmlands" },
    { name: "Sandalwood", href: "/sandalwood-reserves" },
    { name: "Coffee Estates", href: "/coffee-estates" },
    { name: "The Science", href: "/science" },
    { name: "Transparency", href: "/transparency" },
    { name: "Journal", href: "/journal" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
            {/* 
               Navbar Logic:
               - Constant Visibility: Frosted Light Background (Steel/Off-white) to ensure contrast over Hero.
               - Scrolled state: Slightly more opaque/compact.
            */}
            <div
                className={cn(
                    "mx-auto transition-all duration-500 rounded-b-2xl md:rounded-b-[2rem] px-6 md:px-10",
                    // DEFAULT STATE: Light frosted background + BLACK BORDER for visibility
                    "bg-background/95 backdrop-blur-md border border-black shadow-sm",
                    // SCROLLED STATE: slightly more compact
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
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium tracking-wide uppercase transition-all duration-300 relative group",
                                    // Text Color: Dark Charcoal (Foreground)
                                    "text-foreground/80 hover:text-foreground"
                                )}
                            >
                                {link.name}
                                {/* Active Link Highlight: Brand Orange */}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                        {/* CTA Button: Brand Orange Background, White Text, Premium Capsule */}
                        <Button
                            href="/contact"
                            className={cn(
                                "rounded-full px-6 h-9 font-semibold tracking-wide transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5",
                                "bg-primary text-primary-foreground hover:bg-primary/95 text-xs"
                            )}
                        >
                            Book Site Visit
                        </Button>
                    </nav>

                    {/* Mobile Menu Button - Dark Icon for visibility */}
                    <button
                        className="md:hidden z-50 text-foreground"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-8 w-8 text-foreground" /> : <Menu className="h-8 w-8 text-foreground" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-background/98 backdrop-blur-xl z-40 transition-transform duration-500 ease-out md:hidden flex justify-center items-center border-t border-border mt-20",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <nav className="flex flex-col items-center gap-8 text-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            // Mobile Menu Text: Dark Charcoal
                            className="text-2xl font-heading font-medium text-foreground hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button
                        href="/contact"
                        size="lg"
                        className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-12"
                        onClick={() => setIsOpen(false)}
                    >
                        Book Site Visit
                    </Button>
                </nav>
            </div>
        </header>
    );
}
