"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { PageRoot } from "@/components/ui/layout-primitives";
import { AuthCard } from "@/components/portal/AuthCard";
import { PlanPicker, type PlanChoice } from "@/components/portal/PlanPicker";
import { BigButton, Field, Problem } from "@/components/portal/ui";
import { post, useAction } from "@/lib/portal/api";
import { OPEN_PLANS } from "@/lib/portal/openPlans";

export default function CreateAccountPage() {
    const [person, setPerson] = useState({ name: "", mobile: "", referral: "", website: "" });
    const [choice, setChoice] = useState<PlanChoice>({ plan: OPEN_PLANS[0] ?? "card", amount: "" });
    const [sent, setSent] = useState(false);
    const { busy, error, run } = useAction();

    const type = (e: React.ChangeEvent<HTMLInputElement>) => setPerson({ ...person, [e.target.name]: e.target.value });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        run(async () => {
            await post("requests", { ...person, plan: choice.plan, amount: Number(choice.amount) });
            setSent(true);
        });
    };

    return (
        <PageRoot>
            <Navbar />
            <AuthCard title="Create" accent="Account." text="Fill in your details. SIRE India will give you a User ID and password.">
                {sent ? (
                    <div className="text-center py-10 space-y-4" role="status">
                        <CheckCircle2 className="h-20 w-20 text-[#5c8a3c] mx-auto" aria-hidden />
                        <h2 className="text-3xl font-bold tracking-tight">Request Sent</h2>
                        <p className="text-neutral-600">SIRE India will check your details and give you a User ID and password.</p>
                    </div>
                ) : (
                    <form onSubmit={submit} className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight">New Customer</h2>
                        <div className="grid sm:grid-cols-2 gap-6">
                            <Field label="Full Name" name="name" value={person.name} onChange={type} maxLength={80} autoComplete="name" placeholder="Your name" />
                            <Field label="Mobile Number" name="mobile" type="tel" value={person.mobile} onChange={type} maxLength={20} autoComplete="tel" placeholder="+91 99999 99999" />
                        </div>
                        <PlanPicker value={choice} onChange={setChoice} />
                        <Field
                            label="Referral Code (Optional)" name="referral" value={person.referral} onChange={type} required={false} maxLength={20}
                            autoComplete="off" autoCapitalize="characters" hint="If someone from SIRE India gave you a code, type it here."
                        />
                        {/* Hidden from people. Only a spam program fills it in. */}
                        <input name="website" value={person.website} onChange={type} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                        <Problem>{error}</Problem>
                        <BigButton busy={busy}>Submit Request</BigButton>
                        <p className="text-center text-neutral-600">
                            Already a customer?{" "}
                            <Link href="/login" className="font-bold text-orange-600 hover:text-orange-700">Login</Link>
                        </p>
                    </form>
                )}
            </AuthCard>
        </PageRoot>
    );
}
