import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PageRoot } from "@/components/ui/layout-primitives";
import { AccountMenu } from "@/components/portal/AccountMenu";

export function CustomerShell({ name, children }: { name: string; children: ReactNode }) {
    return (
        <PageRoot>
            <Navbar account={<AccountMenu name={name} />} />
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-28 pb-16 space-y-8">{children}</div>
        </PageRoot>
    );
}

export function Today({ day }: { day: string }) {
    return <p className="bg-white border border-stone-200 rounded-full px-5 py-2 text-sm font-semibold text-stone-700 whitespace-nowrap">Today: {day}</p>;
}
