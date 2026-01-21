import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-foreground text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold font-heading mb-6 text-white">SIRE India</h3>
                        <p className="text-white/80 text-sm leading-relaxed mb-6">
                            Redefining agricultural investment through managed farmlands, sandalwood plantations, and premium coffee estates. Secure your legacy with sustainable assets.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-white text-accent">Quick Links</h4>
                        <ul className="space-y-3">
                            {[
                                { name: "Home", href: "/" },
                                { name: "About Us", href: "/about" },
                                { name: "Managed Farmlands", href: "/farmlands" },
                                { name: "Coffee Estates", href: "/coffee-estates" },
                                { name: "Contact", href: "/contact" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Investment Opportunities */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-white text-accent">Investments</h4>
                        <ul className="space-y-3">
                            {[
                                { name: "Sandalwood Plantations", href: "/farmlands" },
                                { name: "Managed Farmlands", href: "/farmlands" },
                                { name: "Coffee Estate Ownership", href: "/coffee-estates" },
                                { name: "General Farmlands", href: "/farmlands" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-white/70 hover:text-accent transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-white text-accent">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-white/80 text-sm">
                                <MapPin className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                                <span>
                                    36/6, Veerabhadreshwara Complex,<br />
                                    Kadabagere Post, Bangalore 562130
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-white/80 text-sm">
                                <Phone className="h-5 w-5 shrink-0 text-accent" />
                                <span>+91 88808 39766</span>
                            </li>
                            <li className="flex items-center gap-3 text-white/80 text-sm">
                                <Mail className="h-5 w-5 shrink-0 text-accent" />
                                <span>info@sireindia.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
                    <p>© {new Date().getFullYear()} SIRE India. All reserved.</p>
                </div>
            </div>
        </footer>
    );
}
