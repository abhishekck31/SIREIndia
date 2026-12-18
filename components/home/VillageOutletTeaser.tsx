import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HIGHLIGHTS = ["Seeds & fertilizers", "Organic & bio inputs", "Drip irrigation", "Animal feeds", "Veterinary care"];

/** Homepage card introducing Village Outlet, SIRE India's rural retail brand. */
export function VillageOutletTeaser() {
    return (
        <section className="relative mx-4 mb-4 overflow-hidden rounded-[2.5rem] bg-vo-cream px-6 py-16 md:px-12 md:py-20">
            <div
                aria-hidden
                className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-vo-yellow/25 blur-3xl"
            />
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
                <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-vo-green">
                        New from SIRE India
                    </span>
                    <Image
                        src="/images/village-outlet/village-outlet-wordmark.webp"
                        alt="Village Outlet"
                        width={1000}
                        height={356}
                        className="mt-6 h-auto w-full max-w-[360px]"
                    />
                </div>
                <div>
                    <h2 className="text-3xl font-bold leading-tight text-stone-900 md:text-4xl">
                        One stop shop for farmers, animal care &amp; rural needs.
                    </h2>
                    <p className="mt-4 text-lg font-light text-stone-600">
                        Our rural retail and franchise brand brings everything a farm needs into one outlet in the village.
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                        {HIGHLIGHTS.map((h) => (
                            <li
                                key={h}
                                className="rounded-full border border-vo-green/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-vo-deep"
                            >
                                {h}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/village-outlet"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-vo-green px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-vo-green/20 transition-all hover:-translate-y-0.5 hover:bg-vo-deep"
                        >
                            Visit Village Outlet
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/village-outlet#franchise"
                            className="inline-flex items-center justify-center rounded-full border border-stone-900/10 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-stone-800 transition-all hover:-translate-y-0.5 hover:border-vo-green/40"
                        >
                            Franchise opportunity
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
