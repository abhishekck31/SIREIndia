import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    Droplets,
    Eye,
    FlaskConical,
    Globe,
    Handshake,
    Leaf,
    Mail,
    MapPin,
    MessageCircle,
    Microscope,
    Phone,
    ShieldCheck,
    Sprout,
    Stethoscope,
    Target,
    Wheat,
    type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OFFICES } from "@/lib/data/offices";
import {
    CUSTOMER_GROUPS,
    DEPARTMENTS,
    EXPANSION,
    FRANCHISE_HIGHLIGHTS,
    FRANCHISE_PACKAGES,
    MORE_VERTICALS,
    SERVICES,
    VILLAGE_OUTLET,
    VILLAGE_OUTLET_PHONES,
    villageOutletWhatsapp,
    type DepartmentIcon,
} from "@/lib/data/villageOutlet";

export const metadata: Metadata = {
    title: "Village Outlet | One Stop Shop for Farmers, Animal Care & Rural Needs | SIRE India",
    description:
        "Village Outlet, a brand of SIRE INDIA INFRA TECH LLP, brings seeds, organic and bio inputs, fertilizers, crop protection, drip irrigation, animal feeds and veterinary care together in one rural outlet. Franchise enquiries welcome.",
    openGraph: {
        title: "Village Outlet by SIRE India",
        description: "One stop shop for farmers, animal care and rural needs. Empowering Rural India.",
        images: ["/images/village-outlet/village-outlet-wordmark.webp"],
    },
};

const ICONS: Record<DepartmentIcon, LucideIcon> = {
    seeds: Sprout,
    organic: Leaf,
    bio: Microscope,
    fertilizer: FlaskConical,
    protection: ShieldCheck,
    irrigation: Droplets,
    feed: Wheat,
    vet: Stethoscope,
};

// Admin office is the address printed on the Village Outlet brand material; the Bangalore branch was added by the client.
const VO_OFFICES = OFFICES.filter((o) => o.id === "admin" || o.id === "branch-bangalore");

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
    return (
        <span
            className={
                "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] " +
                (light ? "text-vo-yellow" : "text-vo-green")
            }
        >
            <span className={"h-px w-6 " + (light ? "bg-vo-yellow" : "bg-vo-green")} />
            {children}
        </span>
    );
}

export default function VillageOutletPage() {
    return (
        <main className="min-h-screen bg-neutral-100 text-stone-900 pb-4">
            <Navbar />

            {/* 1. Hero */}
            <section className="relative mx-4 mt-24 mb-4 overflow-hidden rounded-[2.5rem] bg-vo-cream">
                <div
                    aria-hidden
                    className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-vo-yellow/25 blur-3xl"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-48 -left-32 h-[30rem] w-[30rem] rounded-full bg-vo-leaf/20 blur-3xl"
                />

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-16 md:px-12 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <span className="inline-block rounded-full border border-vo-green/20 bg-white/70 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-vo-green">
                            A brand of {VILLAGE_OUTLET.company}
                        </span>

                        <Image
                            src="/images/village-outlet/village-outlet-wordmark.webp"
                            alt="Village Outlet"
                            width={1000}
                            height={356}
                            priority
                            className="mt-8 h-auto w-full max-w-[420px]"
                        />

                        <h1 className="mt-8 text-4xl font-bold leading-[1.1] text-stone-900 md:text-5xl lg:text-6xl">
                            One stop shop for farmers, animal care &amp; rural needs.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-stone-600 md:text-xl">
                            Seeds, organic and bio inputs, fertilizers, crop protection, drip irrigation, animal feeds
                            and veterinary care, together with daily essentials, in one trusted outlet close to home.
                        </p>
                        <p className="mt-4 text-base font-semibold text-vo-green" lang="kn">
                            {VILLAGE_OUTLET.kannadaTagline}
                        </p>

                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            <a
                                href={villageOutletWhatsapp("franchise")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-vo-green px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-vo-green/20 transition-all hover:-translate-y-0.5 hover:bg-vo-deep"
                            >
                                <MessageCircle className="h-4 w-4" />
                                Franchise enquiry
                            </a>
                            <a
                                href="#departments"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/10 bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-stone-800 transition-all hover:-translate-y-0.5 hover:border-vo-green/40"
                            >
                                Explore products
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Department tiles */}
                    <div className="relative">
                        <div className="rounded-[2rem] bg-gradient-to-br from-vo-green to-vo-deep p-6 shadow-2xl shadow-vo-green/20 md:p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="text-sm font-semibold text-white/90">Eight product departments</p>
                                <span className="rounded-full bg-vo-yellow px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-vo-deep">
                                    Under one roof
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {DEPARTMENTS.map((d) => {
                                    const Icon = ICONS[d.icon];
                                    return (
                                        <div
                                            key={d.title}
                                            className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/10 md:p-4"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-vo-green">
                                                <Icon className="h-5 w-5" />
                                            </span>
                                            <span className="text-xs font-semibold leading-snug text-white md:text-sm">
                                                {d.title}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                            <p className="mt-6 text-center font-heading text-lg italic text-vo-yellow">
                                {VILLAGE_OUTLET.tagline}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Pillars */}
            <section className="mx-4 mb-4 rounded-[2.5rem] bg-white px-6 py-12 md:px-12">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
                    {[
                        { icon: Sprout, title: "Support to farmers", desc: "The right inputs and guidance for every season." },
                        { icon: Handshake, title: "Business opportunity", desc: "A franchise model for rural entrepreneurs." },
                        { icon: MapPin, title: "Rural development", desc: "Bringing quality products to the village." },
                        { icon: BadgeCheck, title: "Genuine products", desc: "Sourced from authorised suppliers and manufacturers." },
                    ].map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="flex flex-col gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-vo-green/10 text-vo-green">
                                <Icon className="h-6 w-6" />
                            </span>
                            <h2 className="font-sans text-base font-bold text-stone-900">{title}</h2>
                            <p className="text-sm leading-relaxed text-stone-500">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Departments */}
            <section id="departments" className="mx-4 mb-4 scroll-mt-28 rounded-[2.5rem] bg-white px-6 py-20 md:px-12 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14 max-w-2xl">
                        <Eyebrow>What we stock</Eyebrow>
                        <h2 className="mt-4 text-3xl font-bold text-stone-900 md:text-5xl">
                            From seeds to harvest, everything for farmers under one roof.
                        </h2>
                        <p className="mt-4 text-lg font-light text-stone-500">
                            Each outlet is organised into clear departments, so farmers and livestock owners find what they
                            need in one visit. Availability depends on local demand and supplier authorisations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {DEPARTMENTS.map((d) => {
                            const Icon = ICONS[d.icon];
                            return (
                                <article
                                    key={d.title}
                                    className="group flex flex-col rounded-3xl border border-stone-200/70 bg-stone-50/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-vo-green/30 hover:bg-white hover:shadow-xl"
                                >
                                    <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-vo-green text-white transition-colors group-hover:bg-vo-leaf">
                                        <Icon className="h-6 w-6" />
                                    </span>
                                    <h3 className="font-sans text-lg font-bold text-stone-900">{d.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-stone-500">{d.summary}</p>
                                    <ul className="mt-5 space-y-2 border-t border-stone-200/70 pt-5">
                                        {d.items.map((item) => (
                                            <li key={item} className="flex items-start gap-2 text-sm text-stone-700">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vo-leaf" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            );
                        })}
                    </div>

                    {/* More verticals */}
                    <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {MORE_VERTICALS.map((v) => (
                            <div key={v.title} className="rounded-3xl bg-vo-yellow/15 p-7 ring-1 ring-vo-yellow/40">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-vo-green">Also at the outlet</p>
                                <h3 className="mt-2 font-sans text-lg font-bold text-stone-900">{v.title}</h3>
                                <p className="mt-1 text-sm text-stone-600">{v.items}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Who we serve + services */}
            <section className="mx-4 mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-[2.5rem] bg-white px-6 py-16 md:px-12">
                    <Eyebrow>Who we serve</Eyebrow>
                    <h2 className="mt-4 text-3xl font-bold text-stone-900 md:text-4xl">Crop farming and livestock, together.</h2>
                    <p className="mt-4 font-light text-stone-500">
                        Village Outlet links the needs of crop farmers and livestock owners, so one trip covers the field
                        and the shed.
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                        {CUSTOMER_GROUPS.map((g) => (
                            <li
                                key={g}
                                className="rounded-full border border-vo-green/20 bg-vo-green/5 px-4 py-2 text-sm font-medium text-vo-deep"
                            >
                                {g}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="rounded-[2.5rem] bg-white px-6 py-16 md:px-12">
                    <Eyebrow>Beyond the counter</Eyebrow>
                    <h2 className="mt-4 text-3xl font-bold text-stone-900 md:text-4xl">Support that comes with every purchase.</h2>
                    <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                        {SERVICES.map((s) => (
                            <li key={s} className="flex items-start gap-3 text-sm text-stone-700">
                                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-vo-leaf" />
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* 5. Vision, mission, expansion */}
            <section className="relative mx-4 mb-4 overflow-hidden rounded-[2.5rem] bg-vo-deep px-6 py-20 text-white md:px-12 md:py-24">
                <Leaf aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rotate-12 text-white/[0.04]" />
                <div className="relative mx-auto max-w-7xl">
                    <Eyebrow light>Where we are going</Eyebrow>
                    <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-5xl">
                        One Village Outlet in every Gram Panchayat.
                    </h2>

                    <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                            <Eye className="h-7 w-7 text-vo-yellow" />
                            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-widest text-white/60">Our vision</h3>
                            <p className="mt-3 text-lg leading-relaxed">To establish a strong rural retail network across India.</p>
                        </div>
                        <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                            <Target className="h-7 w-7 text-vo-yellow" />
                            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-widest text-white/60">Our mission</h3>
                            <p className="mt-3 text-lg leading-relaxed">To empower rural communities through entrepreneurship.</p>
                        </div>
                        <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
                            <Globe className="h-7 w-7 text-vo-yellow" />
                            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-widest text-white/60">Expansion plan</h3>
                            <ol className="mt-4 flex flex-wrap items-center gap-2 text-lg">
                                {EXPANSION.map((step, i) => (
                                    <li key={step} className="flex items-center gap-2">
                                        <span>{step}</span>
                                        {i < EXPANSION.length - 1 && <ArrowRight className="h-4 w-4 text-vo-yellow" />}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Franchise */}
            <section id="franchise" className="mx-4 mb-4 scroll-mt-28 overflow-hidden rounded-[2.5rem] bg-vo-yellow px-6 py-20 md:px-12 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-vo-deep">
                                <span className="h-px w-6 bg-vo-deep" />
                                Franchise opportunity
                            </span>
                            <h2 className="mt-4 text-3xl font-bold text-vo-deep md:text-5xl">
                                Start your business with Village Outlet.
                            </h2>
                            <p className="mt-6 text-lg leading-relaxed text-vo-deep/80">
                                Choose the franchise that fits your area and serve the farmers and livestock owners around
                                you with the brand, products and support of SIRE India.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <a
                                href={villageOutletWhatsapp("franchise")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-vo-deep px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-stone-900"
                            >
                                <MessageCircle className="h-4 w-4" />
                                Join the franchise
                            </a>
                            <a
                                href={VILLAGE_OUTLET_PHONES[0].href}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-vo-deep/20 bg-white/60 px-8 py-4 text-xs font-bold uppercase tracking-widest text-vo-deep transition-all hover:-translate-y-0.5 hover:bg-white"
                            >
                                <Phone className="h-4 w-4" />
                                Call {VILLAGE_OUTLET_PHONES[0].display}
                            </a>
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {FRANCHISE_PACKAGES.map((pkg) => (
                            <article key={pkg.title} className="flex flex-col rounded-[2rem] bg-white p-7 shadow-sm md:p-9">
                                <h3 className="font-sans text-xl font-bold text-stone-900 md:text-2xl">{pkg.title}</h3>
                                <p className="mt-2 text-sm font-medium italic text-vo-green">{pkg.tagline}</p>

                                <div className="mt-6 rounded-2xl bg-vo-cream px-6 py-5">
                                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                        {pkg.priceLabel}
                                    </span>
                                    <div className="mt-1 font-heading text-4xl font-bold text-vo-green md:text-5xl">
                                        {pkg.price}
                                        <span className="align-super text-xl text-vo-deep">*</span>
                                    </div>
                                    <span className="mt-1 block text-sm font-medium text-stone-500">*{pkg.priceNote}</span>
                                </div>

                                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    {pkg.groups.map((group) => {
                                        const Icon = ICONS[group.icon];
                                        return (
                                            <div key={group.title}>
                                                <div className="flex items-center gap-2">
                                                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-vo-green/10">
                                                        <Icon className="h-4 w-4 text-vo-green" />
                                                    </span>
                                                    <h4 className="font-sans text-sm font-bold uppercase tracking-wide text-stone-900">
                                                        {group.title}
                                                    </h4>
                                                </div>
                                                <ul className="mt-3 space-y-2">
                                                    {group.items.map((item) => (
                                                        <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                                                            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-vo-green" />
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-auto pt-6">
                                    <div className="rounded-2xl bg-vo-deep p-6 text-white">
                                        <h4 className="font-sans text-sm font-bold uppercase tracking-wide">Why choose Village Outlet?</h4>
                                        <ul className="mt-3 space-y-2">
                                            {pkg.whyChoose.map((point) => (
                                                <li key={point} className="flex items-start gap-2 text-sm text-white/85">
                                                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-vo-yellow" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        {FRANCHISE_HIGHLIGHTS.map((h) => (
                            <div key={h} className="rounded-2xl bg-white/70 px-4 py-5 text-center text-sm font-bold text-vo-deep">
                                {h}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Promise + contact */}
            <section className="mx-4 mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="flex flex-col justify-between rounded-[2.5rem] bg-white px-6 py-16 md:px-12">
                    <div>
                        <Eyebrow>Our promise</Eyebrow>
                        <p className="mt-6 font-heading text-3xl font-bold leading-snug text-stone-900 md:text-4xl">
                            {VILLAGE_OUTLET.promise}
                        </p>
                        <p className="mt-6 max-w-xl font-light leading-relaxed text-stone-500">
                            Genuine products from legitimate manufacturers and authorised distributors, transparent pricing
                            and correct product information. Seeds, fertilizers, crop-protection products and veterinary
                            medicines are stored and sold as Indian and Karnataka licensing rules require, and veterinary
                            treatment is handled with professional guidance.
                        </p>
                    </div>
                    <div className="mt-10 flex items-center gap-4">
                        <Image
                            src="/images/village-outlet/village-outlet-mark.webp"
                            alt=""
                            width={480}
                            height={440}
                            className="h-14 w-auto"
                        />
                        <p className="text-sm text-stone-500">
                            Village Outlet™ is a brand of {VILLAGE_OUTLET.company}.{" "}
                            <Link href="/legacy#leadership" className="font-semibold text-vo-green hover:underline">
                                Meet our leadership
                            </Link>
                        </p>
                    </div>
                </div>

                <div id="contact" className="scroll-mt-28 rounded-[2.5rem] bg-stone-950 px-6 py-16 text-white md:px-12">
                    <Eyebrow light>Contact & enquiries</Eyebrow>
                    <h2 className="mt-4 text-3xl font-bold md:text-4xl">Talk to the Village Outlet team.</h2>
                    <ul className="mt-10 space-y-6 text-sm">
                        <li className="flex items-start gap-4">
                            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-vo-yellow" />
                            <div className="flex flex-col gap-1">
                                {VILLAGE_OUTLET_PHONES.map((p) => (
                                    <a key={p.href} href={p.href} className="text-base text-white/90 hover:text-white">
                                        {p.display}
                                    </a>
                                ))}
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-vo-yellow" />
                            <a href={`mailto:${VILLAGE_OUTLET.email}`} className="text-base text-white/90 hover:text-white">
                                {VILLAGE_OUTLET.email}
                            </a>
                        </li>
                        <li className="flex items-start gap-4">
                            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-vo-yellow" />
                            <a href={VILLAGE_OUTLET.websiteUrl} className="text-base text-white/90 hover:text-white">
                                {VILLAGE_OUTLET.website}
                            </a>
                        </li>
                        <li className="flex items-start gap-4">
                            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-vo-yellow" />
                            <div className="space-y-5">
                                {VO_OFFICES.map((office) => (
                                    <div key={office.id}>
                                        <span className="block text-xs font-bold uppercase tracking-widest text-white">
                                            {office.name}
                                        </span>
                                        <address className="mt-1 not-italic leading-relaxed text-white/70">
                                            {office.addressLines.map((line) => (
                                                <span key={line} className="block">
                                                    {line}
                                                </span>
                                            ))}
                                        </address>
                                        <span className="mt-1 block text-white/70">
                                            {office.phones.map((p, i) => (
                                                <span key={p.href}>
                                                    {i > 0 && " / "}
                                                    <a href={p.href} className="hover:text-vo-yellow">
                                                        {p.display}
                                                    </a>
                                                </span>
                                            ))}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </li>
                    </ul>
                    <a
                        href={villageOutletWhatsapp("products")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-10 inline-flex items-center gap-2 rounded-full bg-vo-yellow px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-vo-deep transition-all hover:-translate-y-0.5"
                    >
                        <MessageCircle className="h-4 w-4" />
                        Ask about products
                    </a>
                </div>
            </section>

            <Footer />
        </main>
    );
}
