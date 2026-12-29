"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { PageRoot } from "@/components/ui/layout-primitives";
import { AuthCard } from "@/components/portal/AuthCard";
import { BigButton, Field, Problem } from "@/components/portal/ui";
import { ApiError, get, post, useAction, type Me } from "@/lib/portal/api";

export default function ChangePasswordPage() {
    const router = useRouter();
    const [user, setUser] = useState<Me["user"]>(null);
    const [current, setCurrent] = useState("");
    const [next, setNext] = useState("");
    const [again, setAgain] = useState("");
    const { busy, error, run } = useAction();

    useEffect(() => {
        get<Me>("me").then((me) => (me.user ? setUser(me.user) : router.replace("/login"))).catch(() => {});
    }, [router]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            if (next !== again) throw new ApiError("The two new passwords are different.", 400);
            await post("password", { current, new: next });
            router.replace(user?.role === "admin" ? "/admin/requests" : "/dashboard");
        });
    };

    return (
        <PageRoot>
            <Navbar />
            <AuthCard
                title="Your Own" accent="Password."
                text={user?.mustChangePassword ? "Choose a password that only you know. You'll use it from now on." : "Choose a new password for your account."}
            >
                <form onSubmit={submit} className="space-y-6">
                    <h2 className="text-3xl font-bold tracking-tight">Change Password</h2>
                    <input type="hidden" autoComplete="username" value={user?.id ?? ""} readOnly />
                    <Field label={user?.mustChangePassword ? "Password you were given" : "Current password"} type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
                    <Field label="New password" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters, with some letters." value={next} onChange={(e) => setNext(e.target.value)} />
                    <Field label="New password again" type="password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} />
                    <Problem>{error}</Problem>
                    <BigButton busy={busy}>Save Password</BigButton>
                </form>
            </AuthCard>
        </PageRoot>
    );
}
