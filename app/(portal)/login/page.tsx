import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { PageRoot } from "@/components/ui/layout-primitives";
import { AuthCard } from "@/components/portal/AuthCard";
import { LoginForm } from "@/components/portal/LoginForm";
import { PRIMARY_PHONE } from "@/lib/data/offices";

export default function LoginPage() {
    return (
        <PageRoot>
            <Navbar />
            <AuthCard title="Welcome" accent="Back." text="Log in to see your plans, payments and payouts.">
                <LoginForm role="customer" home="/dashboard" />
                <p className="mt-8 text-center text-neutral-600">
                    New customer?{" "}
                    <Link href="/create-account" className="ml-1 font-bold text-orange-600 hover:text-orange-700">Create Account</Link>
                </p>
                <p className="mt-3 text-center text-sm text-neutral-500">
                    Forgot your password? Call{" "}
                    <a href={PRIMARY_PHONE.href} className="font-semibold underline underline-offset-4">{PRIMARY_PHONE.display}</a>
                </p>
            </AuthCard>
        </PageRoot>
    );
}
