import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** A picture with a heading beside a form, for the pages people see before they log in. */
export function AuthCard({ title, accent, text, admin, children }: {
    title: string;
    accent: string;
    text: string;
    admin?: boolean;
    children: ReactNode;
}) {
    return (
        <section className={cn("mx-4 rounded-[2.5rem] bg-white shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-[2fr_3fr]", admin ? "mt-4" : "mt-24")}>
            <div className={cn("relative flex flex-col justify-end p-8 md:p-12 min-h-56 text-white", admin ? "bg-black" : "bg-stone-800")}>
                {admin ? (
                    <div className="absolute top-8 left-8 md:left-12 bg-white rounded-2xl px-4 py-2">
                        <Image src="/images/sire-india-logo.png" alt="SIRE India" width={419} height={325} priority className="h-16 w-auto" />
                    </div>
                ) : (
                    <>
                        <Image
                            src="/assets/images/misty-coffee-estate-small.webp" alt="" fill priority
                            sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/45" />
                    </>
                )}
                <div className={cn("relative", admin && "pt-28")}>
                    <h1 className="text-5xl md:text-6xl font-bold leading-[1.05]">
                        {title}<span className="block text-orange-400">{accent}</span>
                    </h1>
                    <p className="mt-4 text-lg font-light text-stone-200">{text}</p>
                </div>
            </div>
            <div className="p-4 md:p-10">
                <div className="bg-neutral-50 border border-neutral-100 rounded-[2rem] p-6 md:p-12 max-w-2xl mx-auto">{children}</div>
            </div>
        </section>
    );
}
