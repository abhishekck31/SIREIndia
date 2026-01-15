"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Sprout } from "lucide-react";

export default function JournalPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <section className="pt-40 pb-20 container px-4 mx-auto text-center">
                <div className="inline-flex items-center justify-center h-20 w-20 bg-emerald-100 text-emerald-800 rounded-full mb-8">
                    <Sprout className="h-10 w-10" />
                </div>
                <SectionHeading
                    centered
                    title="The SIRE Journal"
                    subtitle="Insights on agricultural wealth, sustainability, and legacy building. Coming soon."
                />
            </section>

            <Footer />
        </main>
    );
}
