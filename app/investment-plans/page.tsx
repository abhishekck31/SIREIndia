import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmountCell, PlanPageSection, ReturnsTable, type ReturnsTableColumn } from "@/components/common/ReturnsTable";
import { formatINR, formatLakhs } from "@/lib/formatCurrency";
import {
    BASE_FIRST_MONTH_PAYOUT,
    BASE_INVESTMENT,
    BASE_MONTHLY_INCREASE,
    DURATION_MONTHS,
    INVESTMENT_PLANS,
    type InvestmentPlanRow,
} from "@/lib/data/investmentPlans";

export const metadata: Metadata = {
    title: "Monthly Income Investment Plan | SIRE India",
    description: `Earn a growing monthly income with SIRE India: an investment of ${formatINR(BASE_INVESTMENT)} pays ${formatINR(BASE_FIRST_MONTH_PAYOUT)} in month 1, rising by ${formatINR(BASE_MONTHLY_INCREASE)} every month. Compare ₹${formatLakhs(INVESTMENT_PLANS[0].investment)} to ₹${formatLakhs(INVESTMENT_PLANS[INVESTMENT_PLANS.length - 1].investment)} plans.`,
};

const columns: ReturnsTableColumn<InvestmentPlanRow>[] = [
    {
        key: "investment",
        header: "Investment",
        subHeader: "(₹ / Lakhs)",
        render: (r) => <AmountCell value={formatINR(r.investment)} sub={formatLakhs(r.investment)} />,
    },
    {
        key: "month1",
        header: "Month 1 payout",
        render: (r) => <span className="text-white font-bold">{formatINR(r.firstMonthPayout)}</span>,
    },
    {
        key: "increase",
        header: "Monthly increase",
        subHeader: "(every month)",
        render: (r) => <span className="text-amber-500 font-bold">+{formatINR(r.monthlyIncrease)}</span>,
    },
    {
        key: "lastMonth",
        header: `Month ${DURATION_MONTHS} payout`,
        render: (r) => <span className="text-white font-bold">{formatINR(r.lastMonthPayout)}</span>,
    },
    {
        key: "total",
        header: `Total in ${DURATION_MONTHS} months`,
        headerClassName: "font-bold text-green-400 text-base",
        render: (r) => <span className="font-bold text-green-400 text-lg">{formatINR(r.totalPayout)}</span>,
    },
];

export default function InvestmentPlansPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <PlanPageSection
                enquiryMessage="Hi, I'm interested in the SIRE India Monthly Income Investment Plan."
                intro={
                    <>
                        Every {formatINR(BASE_INVESTMENT)} invested pays {formatINR(BASE_FIRST_MONTH_PAYOUT)} in the first
                        month, and your payout grows by {formatINR(BASE_MONTHLY_INCREASE)} every month after that.
                    </>
                }
            >
                <ReturnsTable
                    title="Monthly Income Investment Plan"
                    badge={`Monthly income from ${formatINR(BASE_FIRST_MONTH_PAYOUT)}`}
                    columns={columns}
                    rows={INVESTMENT_PLANS}
                    getRowKey={(r) => r.investment}
                />
            </PlanPageSection>
            <Footer />
        </main>
    );
}
