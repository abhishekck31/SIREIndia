"use client";

import { useState } from "react";
import Link from "next/link";
import { PageRoot } from "@/components/ui/layout-primitives";
import { AuthCard } from "@/components/portal/AuthCard";
import { BigButton, Field, Note, Problem } from "@/components/portal/ui";
import { ApiError, post, useAction } from "@/lib/portal/api";

/** Makes an office login, or a new password for one. Works only with the owner's setup code. */
export default function AdminSetupPage() {
    const [done, setDone] = useState(false);
    const { busy, error, run } = useAction();

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const { again, ...login } = Object.fromEntries(new FormData(e.currentTarget));
        run(async () => {
            if (login.password !== again) throw new ApiError("The two passwords are different.", 400);
            await post("admin/setup", login);
            setDone(true);
        });
    };

    return (
        <PageRoot>
            <AuthCard admin title="Office" accent="Setup." text="Make a login for each person in the office, so the history shows who did what.">
                {done ? (
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">The Login Is Ready</h2>
                        <Note>When every office login is made, remove SETUP_CODE in Cloudflare. That switches this page off.</Note>
                        <Link href="/admin" className="block text-center rounded-xl bg-black text-white font-bold py-4">Go to Login</Link>
                    </div>
                ) : (
                    <form method="post" onSubmit={submit} className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">Make an Office Login</h2>
                        <Field label="Setup Code" type="password" name="code" autoComplete="off" hint="The SETUP_CODE that you saved in Cloudflare." />
                        <Field label="Admin ID" name="id" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="For example: owner" />
                        <Field label="Name" name="name" autoComplete="off" placeholder="The name that the history shows" />
                        <Field label="Password" type="password" name="password" autoComplete="new-password" minLength={8} hint="At least 8 characters, with some letters." />
                        <Field label="Password Again" type="password" name="again" autoComplete="new-password" />
                        <Problem>{error}</Problem>
                        <BigButton busy={busy}>Save Login</BigButton>
                    </form>
                )}
            </AuthCard>
        </PageRoot>
    );
}
