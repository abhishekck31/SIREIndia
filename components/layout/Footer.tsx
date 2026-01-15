import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    {/* Company Info & Social Proof */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold font-heading mb-6 text-white">SIRE India</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
                            Redefining agricultural investment through managed farmlands, sandalwood plantations, and premium coffee estates. Secure your legacy with sustainable assets.
                        </p>

                        {/* Social Proof Counters */}
                        <div className="flex gap-8 border-t border-white/10 pt-6">
                            <div>
                                <span className="block text-3xl font-bold text-primary">500+</span>
                                <span className="text-xs text-slate-500 uppercase tracking-widest">Acres Managed</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-bold text-primary">1000+</span>
                                <span className="text-xs text-slate-500 uppercase tracking-widest">Happy Families</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-primary">Explore</h4>
                        <ul className="space-y-3">
                            {[
                                { name: "Managed Farmlands", href: "/farmlands" },
                                { name: "Sandalwood Reserves", href: "/sandalwood-reserves" },
                                { name: "Coffee Estates", href: "/coffee-estates" },
                                { name: "The Science", href: "/science" },
                                { name: "About Us", href: "/about" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-slate-400 hover:text-primary transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal & Trust */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-primary">Transparency</h4>
                        <ul className="space-y-3">
                            {[
                                { name: "Legal Document Library", href: "/transparency" },
                                { name: "Due Diligence Process", href: "/transparency" },
                                { name: "Track Your Farm", href: "/transparency" },
                                { name: "Privacy Policy", href: "/privacy" }, // Placeholder
                                { name: "Terms of Service", href: "/terms" }, // Placeholder
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-slate-400 hover:text-primary transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Certifications & Contact */}
                    <div>
                        <h4 className="text-lg font-semibold font-heading mb-6 text-primary">Certifications</h4>
                        <div className="flex gap-3 mb-8">
                            {/* Placeholders for Cert Logos */}
                            <div className="h-10 w-10 bg-white/10 rounded flex items-center justify-center text-xs text-slate-500">ISO</div>
                            <div className="h-10 w-10 bg-white/10 rounded flex items-center justify-center text-xs text-slate-500">ORG</div>
                            <div className="h-10 w-10 bg-white/10 rounded flex items-center justify-center text-xs text-slate-500">RERA</div>
                        </div>

                        <h4 className="text-lg font-semibold font-heading mb-4 text-primary">Contact</h4>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-slate-400 text-sm">
                                <Phone className="h-4 w-4 text-primary" /> +91 94277 64375
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 text-sm">
                                <Mail className="h-4 w-4 text-primary" /> invest@sireindia.com
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-sm">
                    <p>© {new Date().getFullYear()} SIRE India. All reserved.</p>
                    <p>Designed for Legacy.</p>
                </div>
            </div>
        </footer>
    );
}
