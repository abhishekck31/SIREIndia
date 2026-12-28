"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type PlanKind = "card" | "income";

export interface Person {
    id: string;
    name: string;
    mobile: string;
}

export interface Me {
    user: (Person & { role: "customer" | "admin"; mustChangePassword: boolean }) | null;
}

export type InstalmentStatus = "due" | "next" | "upcoming" | "overdue" | "sentBack" | "pending" | "done";

export interface Instalment {
    id: number;
    month: number;
    amount: number;
    dueOn: string | null;
    status: InstalmentStatus;
    canPay: boolean;
    transactionId: string;
    proofId: number | null;
    reason: string;
}

export interface Payout {
    id: number;
    month: number;
    amount: number;
    dueOn: string;
    paidOn: string | null;
    transactionId: string;
    status: "paid" | "dueToday" | "overdue" | "next" | "upcoming";
    canMark: boolean;
}

export interface Plan {
    id: number;
    kind: PlanKind;
    amount: number;
    bonus: number;
    startedOn: string | null;
    instalments: Instalment[];
    payouts?: Payout[];
}

export interface Bank {
    holder: string;
    bankName: string;
    number: string;
    ifsc: string;
}

export interface Proof {
    id: number;
    customer: Person;
    kind: PlanKind;
    month: number;
    dueOn: string | null;
    amount: number;
    transactionId: string;
    status: "pending" | "accepted" | "rejected";
    reason: string;
    sentAt: string;
    decidedAt: string | null;
}

export class ApiError extends Error {
    constructor(message: string, public status: number, public field?: string) {
        super(message);
    }
}

const BASE = "/api/portal/";
const UNAVAILABLE = "We can't reach the login service right now. Please try again in a little while.";

export const proofImage = (id: number) => `${BASE}proofs/${id}/image`;

function csrfToken(): string {
    return document.cookie.match(/(?:^|; )sire_csrf=([^;]+)/)?.[1] ?? "";
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
    let response: Response;
    let body: unknown;
    try {
        response = await fetch(BASE + path, { cache: "no-store", credentials: "same-origin", ...init });
        body = await response.json();
    } catch {
        throw new ApiError(UNAVAILABLE, 0);
    }
    if (!response.ok) {
        const { error, field } = body as { error?: string; field?: string };
        throw new ApiError(error ?? UNAVAILABLE, response.status, field);
    }
    return body as T;
}

export const get = <T,>(path: string) => call<T>(path);

/** Sends JSON, or a form when it holds a file. */
export async function post<T = { ok: true }>(path: string, data: object | FormData = {}): Promise<T> {
    if (!csrfToken()) await get<Me>("me"); // Sets the cookie.
    const isForm = data instanceof FormData;
    return call<T>(path, {
        method: "POST",
        headers: { "X-CSRFToken": csrfToken(), ...(isForm ? {} : { "Content-Type": "application/json" }) },
        body: isForm ? data : JSON.stringify(data),
    });
}

export const errorText = (error: unknown) => (error instanceof ApiError ? error.message : UNAVAILABLE);

/** Loads a signed-in page's data. Someone who isn't signed in is taken to the right login page. */
export function useApi<T>(path: string) {
    const router = useRouter();
    const [state, setState] = useState<{ path: string; data?: T; error?: string }>({ path });

    const load = useCallback(async () => {
        try {
            const data = await get<T>(path);
            setState({ path, data });
        } catch (error) {
            const status = error instanceof ApiError ? error.status : 0;
            if (status === 401) router.replace(path.startsWith("admin") ? "/admin" : "/login");
            else if (status === 403) router.replace("/change-password");
            else setState({ path, error: errorText(error) });
        }
    }, [path, router]);

    useEffect(() => {
        // The state changes only after the server answers.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        load();
    }, [load]);

    // Never show one customer's answer while another's page is loading.
    const current = state.path === path ? state : { path };
    return { data: current.data, error: current.error, reload: load };
}

/** Runs one action at a time and keeps its error for the form to show. */
export function useAction() {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const run = async (action: () => Promise<void>) => {
        if (busy) return;
        setBusy(true);
        setError("");
        try {
            await action();
        } catch (problem) {
            setError(errorText(problem));
        } finally {
            setBusy(false);
        }
    };
    return { busy, error, run };
}
