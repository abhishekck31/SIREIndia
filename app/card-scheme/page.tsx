import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmountCell, PlanPageSection, ReturnsTable, type ReturnsTableColumn } from "@/components/common/ReturnsTable";
import { formatINR } from "@/lib/formatCurrency";
import {
    BONUS_MULTIPLIER,
    CARD_SCHEME_PLANS,
    DURATION_MONTHS,
    MONTHLY_AMOUNTS,
    type CardSchemeRow,
} from "@/lib/data/cardScheme";

const monthsLabel = (n: number) => `${n} ${n === 1 ? "month" : "months"}`;
const monthsPossessive = (n: number) => (n === 1 ? "1 month's" : `${n} months'`);
const example = CARD_SCHEME_PLANS[0];

export const metadata: Metadata = {
    title: "SIRE India Card Scheme | Monthly Savings + Bonus",
    description: `Save monthly with the SIRE India Card Scheme: pay for ${monthsLabel(DURATION_MONTHS)} and get ${monthsPossessive(BONUS_MULTIPLIER)} payment as a bonus. Plans from ${formatINR(MONTHLY_AMOUNTS[0])} to ${formatINR(MONTHLY_AMOUNTS[MONTHLY_AMOUNTS.length - 1])} per month.`,
};

const columns: ReturnsTableColumn<CardSchemeRow>[] = [
    {
        key: "monthly",
        header: "Monthly Payment",
        subHeader: "(₹ / month)",
        render: (r) => <AmountCell value={formatINR(r.monthlyPayment)} sub="per month" />,
    },
    {
        key: "duration",
        header: "Duration",
        align: "center",
        render: (r) => <span className="text-white font-bold">{monthsLabel(r.durationMonths)}</span>,
    },
    {
        key: "paid",
        header: "Total Paid",
        render: (r) => <span className="text-white font-bold">{formatINR(r.totalPaid)}</span>,
    },
    {
        key: "bonus",
        header: "Bonus",
        subHeader: `(${BONUS_MULTIPLIER}× monthly)`,
        headerClassName: "text-amber-500",
        render: (r) => <span className="text-amber-500 font-bold">+{formatINR(r.bonus)}</span>,
    },
    {
        key: "total",
        header: "Total You Receive",
        headerClassName: "font-bold text-green-400 text-base",
        render: (r) => <span className="font-bold text-green-400 text-lg">{formatINR(r.totalReceived)}</span>,
    },
];

export default function CardSchemePage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <PlanPageSection
                enquiryMessage="Hi, I'm interested in the SIRE India Card Scheme."
                intro={
                    <>
                        Pay a fixed amount every month for {monthsLabel(DURATION_MONTHS)} and receive a bonus at the end.
                        For example, {formatINR(example.monthlyPayment)}/month × {DURATION_MONTHS} ={" "}
                        {formatINR(example.totalPaid)} paid, plus a {formatINR(example.bonus)} bonus —{" "}
                        {formatINR(example.totalReceived)} in total.
                    </>
                }
            >
                <ReturnsTable
                    title="SIRE India Card Scheme"
                    badge={`Get ${monthsPossessive(BONUS_MULTIPLIER)} payment as bonus`}
                    columns={columns}
                    rows={CARD_SCHEME_PLANS}
                    getRowKey={(r) => r.monthlyPayment}
                />
            </PlanPageSection>
            <Footer />
        </main>
    );
}
