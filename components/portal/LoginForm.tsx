"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { get, post, useAction, type Me } from "@/lib/portal/api";
import { BigButton, Field, Problem } from "@/components/portal/ui";

export function LoginForm({ role, home }: { role: "customer" | "admin"; home: string }) {
    const router = useRouter();
    const { busy, error, run } = useAction();

    useEffect(() => {
        // Someone who is already logged in goes straight in. A problem here shows when they press Login.
        get<Me>("me").then(({ user }) => { if (user?.role === role) router.replace(home); }).catch(() => {});
    }, [role, home, router]);

    // Read from the form itself, so an ID that a password manager filled in early is never lost.
    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { id, password } = Object.fromEntries(new FormData(e.currentTarget));
        run(async () => {
            const { mustChangePassword } = await post<{ mustChangePassword: boolean }>("login", { role, id, password });
            router.replace(mustChangePassword ? "/change-password" : home);
        });
    };

    return (
        <form method="post" onSubmit={submit} className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">{role === "admin" ? "Sign in as Admin" : "Customer Login"}</h2>
            <Field
                label={role === "admin" ? "Admin ID" : "User ID"} name="id"
                autoComplete="username" autoCapitalize="none" spellCheck={false}
                placeholder={role === "admin" ? "Enter admin ID" : "Enter your User ID"}
            />
            <Field
                label="Password" type="password" name="password"
                autoComplete="current-password" placeholder="Enter your password"
            />
            <Problem>{error}</Problem>
            <BigButton busy={busy}>Login</BigButton>
        </form>
    );
}
