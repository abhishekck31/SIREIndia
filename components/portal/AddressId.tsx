"use client";

import { Suspense, type ComponentType } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Gives a page the id at the end of its address, as in /dashboard/pay?id=5. The pages are ready-made
 * files, one for all customers, so the id can't be a part of the path.
 */
export function withAddressId(Page: ComponentType<{ id: string }>) {
    function WithId() {
        const id = useSearchParams().get("id") ?? "";
        return <Page key={id} id={id} />;
    }
    return function PageWithId() {
        return <Suspense><WithId /></Suspense>;
    };
}
