"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { post } from "@/lib/portal/api";

/** The dark pill with the person's name, holding Change Password and Log Out. */
export function AccountMenu({ name, admin }: { name: string; admin?: boolean }) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const item = "block w-full text-left px-6 py-2.5 text-sm font-semibold text-neutral-700 hover:text-orange-600 hover:bg-stone-50";

    const logOut = async () => {
        await post("logout").catch(() => {});
        router.replace(admin ? "/admin" : "/login");
    };

    return (
        <div className="relative" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
            <button
                type="button" aria-expanded={open} onClick={() => setOpen(!open)}
                className="block max-w-48 truncate rounded-full bg-stone-900 hover:bg-stone-700 text-white text-sm font-bold px-5 py-2.5 transition-colors"
            >
                {name}
            </button>
            {open && (
                <div className="absolute top-full mt-2 left-0 xl:left-auto xl:right-0 w-52 bg-white border border-black/10 rounded-2xl shadow-xl py-3 z-50">
                    <Link href="/change-password" className={item}>Change Password</Link>
                    <button type="button" className={item} onClick={logOut}>Log Out</button>
                </div>
            )}
        </div>
    );
}
