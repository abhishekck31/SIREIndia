"use client";

import { cn } from "@/lib/utils";
import { Marquee } from "./marquee";

const realTestimonials = [
    {
        name: "Rajesh Gowda",
        username: "Tech Entrepreneur",
        body: "I was skeptical about Farmland investments, but SIRE's transparency is unmatched. The scientific approach to sandalwood cultivation convinced me.",
        img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
    },
    {
        name: "Anita Desai",
        username: "Doctor",
        body: "A perfect weekend getaway that also grows my wealth. The 50:50 model is fair, and the managed service means I don't worry about maintenance.",
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    },
    {
        name: "Vikram Mehta",
        username: "NRI Investor",
        body: "Visiting my plot in managed farmlands was a breath of fresh air. The security and infrastructure are world-class. Highly recommended.",
        img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    },
    {
        name: "Suresh Menon",
        username: "Retired Banker",
        body: "Coffee estates have always been my dream. owning a slice of Western Ghats with SIRE was seamless. The yield reports are detailed and timely.",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    {
        name: "Priya Reddy",
        username: "Architect",
        body: "The landscape design of the Sree Chandana Woods is beautiful. It's not just a farm; it's a legacy I'm proud to leave for my children.",
        img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    },
    {
        name: "Karthik N",
        username: "Software Engineer",
        body: "Passive income from agriculture is the best hedge against inflation. SIRE made it accessible and professional.",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
];

const firstRow = realTestimonials.slice(0, realTestimonials.length / 2);
const secondRow = realTestimonials.slice(realTestimonials.length / 2);

const ReviewCard = ({
    img,
    name,
    username,
    body,
}: {
    img: string;
    name: string;
    username: string;
    body: string;
}) => {
    return (
        <figure
            className={cn(
                "relative h-48 w-80 cursor-pointer overflow-hidden rounded-xl border p-6",
                // light styles
                "border-slate-200 bg-white/50 hover:bg-white transition-colors duration-300",
                // dark styles
                "dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10",
            )}
        >
            <div className="flex flex-row items-center gap-3 mb-4">
                <img className="rounded-full object-cover" width="40" height="40" alt={name} src={img} />
                <div className="flex flex-col">
                    <figcaption className="text-sm font-bold text-slate-900 dark:text-white">
                        {name}
                    </figcaption>
                    <p className="text-xs font-medium text-slate-500 dark:text-white/40">{username}</p>
                </div>
            </div>
            <blockquote className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                "{body}"
            </blockquote>
        </figure>
    );
};

export function ThreeDTestimonials() {
    return (
        <div className="relative flex h-[600px] w-full flex-col items-center justify-center gap-10 overflow-hidden bg-slate-50/50 dark:bg-slate-950 px-4 md:px-20 py-20">
            <div className="text-center max-w-2xl mb-8 z-10">
                <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-emerald-600 mb-4">Community</h2>
                <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900 dark:text-white">What Our Clients Tell</h3>
            </div>

            <div className="flex h-full w-full flex-col gap-4 lg:flex-row relative z-0">
                {/* Desktop: 3D effect with 2 columns. Mobile: Stacked or single. */}
                {/* Actually, let's make it a nice single block 3D marquee for visual impact */}

                <div className="relative flex h-full w-full flex-row items-center justify-center overflow-hidden rounded-lg bg-transparent md:shadow-xl">
                    <Marquee pauseOnHover vertical className="[--duration:40s] [--gap:2rem]">
                        {firstRow.map((review) => (
                            <ReviewCard key={review.username} {...review} />
                        ))}
                    </Marquee>
                    <Marquee reverse pauseOnHover vertical className="[--duration:40s] [--gap:2rem] hidden md:flex">
                        {secondRow.map((review) => (
                            <ReviewCard key={review.username} {...review} />
                        ))}
                    </Marquee>
                    <Marquee pauseOnHover vertical className="[--duration:45s] [--gap:2rem] hidden lg:flex">
                        {firstRow.map((review) => (
                            <ReviewCard key={review.username} {...review} />
                        ))}
                    </Marquee>

                    <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-slate-50/50 dark:from-slate-950"></div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-50/50 dark:from-slate-950"></div>
                </div>
            </div>
        </div>
    );
}
