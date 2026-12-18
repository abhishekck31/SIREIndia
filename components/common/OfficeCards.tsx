import { MapPin, Navigation, Phone } from "lucide-react";
import { OFFICES, directionsLink } from "@/lib/data/offices";

/** Registered / Admin / Branch office cards, rendered from lib/data/offices.ts. */
export function OfficeCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {OFFICES.map((office) => (
                <div
                    key={office.id}
                    className="bg-stone-900 border border-stone-800 p-6 md:p-8 rounded-3xl text-stone-100 flex flex-col shadow-lg"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-green-900/30 text-green-500 rounded-xl">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white">{office.name}</h3>
                    </div>

                    <address className="not-italic text-stone-300 text-sm leading-relaxed mb-6">
                        {office.addressLines.map((line) => (
                            <span key={line} className="block">{line}</span>
                        ))}
                    </address>

                    <ul className="space-y-2 mb-6">
                        {office.phones.map((p) => (
                            <li key={p.href}>
                                <a
                                    href={p.href}
                                    className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-mono text-sm transition-colors"
                                >
                                    <Phone className="w-4 h-4" /> {p.display}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href={directionsLink(office)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-stone-700 bg-stone-950 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                        <Navigation className="w-4 h-4" /> Get Directions
                    </a>
                </div>
            ))}
        </div>
    );
}
