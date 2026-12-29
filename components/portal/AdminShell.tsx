"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AccountMenu } from "@/components/portal/AccountMenu";
import { cn } from "@/lib/utils";

const TABS = [
    { name: "Account Requests", href: "/admin/requests" },
    { name: "Payments", href: "/admin/payments" },
    { name: "Customers", href: "/admin/customers" },
    { name: "Referral Codes", href: "/admin/referrals" },
    { name: "Payouts Due", href: "/admin/payouts" },
    { name: "Pay Details", href: "/admin/pay-details" },
];

export function AdminShell({ title, note, side, children }: { title?: string; note?: ReactNode; side?: ReactNode; children: ReactNode }) {
    const path = usePathname();
    return (
        <main className="min-h-screen bg-neutral-100 text-black font-sans pb-16">
            <header className="max-w-7xl mx-auto bg-white border border-black/10 border-t-0 rounded-b-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-6 md:px-10 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <div className="flex items-center gap-4">
                    <Link href="/admin/requests"><Image src="/images/sire-india-logo.png" alt="SIRE India" width={419} height={325} priority className="h-14 w-auto" /></Link>
                    <span className="bg-stone-900 text-white text-xs font-bold tracking-widest rounded-lg px-3 py-1.5">ADMIN</span>
                </div>
                <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {TABS.map((tab) => (
                        <Link
                            key={tab.href} href={tab.href} aria-current={path.startsWith(tab.href) ? "page" : undefined}
                            className={cn("text-sm font-bold hover:text-orange-600", path.startsWith(tab.href) ? "text-orange-600" : "text-neutral-800")}
                        >
                            {tab.name}
                        </Link>
                    ))}
                    <AccountMenu name="Admin" admin />
                </nav>
            </header>
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-8 space-y-6">
                {title && (
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                            {title} {note && <span className="ml-2 font-sans text-lg font-semibold text-neutral-500 tracking-normal">{note}</span>}
                        </h1>
                        {side}
                    </div>
                )}
                {children}
            </div>
        </main>
    );
}
