import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Trees, Tractor, Map } from "lucide-react";

const categories = [
    {
        title: "Sandalwood Reserves",
        subtitle: "Plant a Legacy",
        description: "The tree that grows wealth. Professionally managed sandalwood plantations designed for biological compounding and intergenerational value.",
        icon: Trees,
        image: "https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=2874&auto=format&fit=crop",
        href: "/farmlands#sandalwood",
        color: "bg-primary"
    },
    {
        title: "Managed Farmlands",
        subtitle: "Your Private Sanctuary",
        description: "The 'Weekend Farmer' experience without the toil. Own fertile land within a gated community, fully secured and cultivated by our experts.",
        icon: Tractor,
        image: "https://images.unsplash.com/photo-1605000797499-95a053545e58?q=80&w=2942&auto=format&fit=crop",
        href: "/farmlands#managed",
        color: "bg-secondary"
    },
    {
        title: "Heritage Coffee Estates",
        subtitle: "The Planter's Life",
        description: "Own a slice of history in the Western Ghats. A perfect blend of agricultural income, cool climate luxury, and asset appreciation.",
        icon: Map, // Coffee icon alternative for general land, or specialized
        image: "https://images.unsplash.com/photo-1511537632536-b74c2769373d?q=80&w=2915&auto=format&fit=crop",
        href: "/coffee-estates",
        color: "bg-slate-900"
    }
];

export function InvestmentCategories() {
    return (
        <SectionWrapper className="bg-background">
            <SectionHeading
                title="The Collections"
                subtitle="Curated agricultural assets for the discerning investor."
                centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                {categories.map((cat, index) => (
                    <Link
                        key={index}
                        href={cat.href}
                        className="group relative h-[600px] overflow-hidden rounded-none shadow-sm cursor-pointer"
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
                            style={{ backgroundImage: `url('${cat.image}')` }}
                        />

                        {/* Gradient Overlay */}
                        <div className={cn("absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-30 bg-black")} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                        {/* Content */}
                        <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                            <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                                <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3 opacity-90">
                                    {cat.subtitle}
                                </p>
                                <h3 className="text-3xl font-heading font-medium mb-6 leading-tight">
                                    {cat.title}
                                </h3>

                                <div className="h-px w-12 bg-accent mb-6 transition-all duration-500 group-hover:w-24" />

                                <p className="text-white/80 leading-relaxed font-light text-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                                    {cat.description}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </SectionWrapper>
    );
}
