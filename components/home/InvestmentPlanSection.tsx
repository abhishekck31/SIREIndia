"use client";

import { AmountCell, PlanSection, ReturnsTable, type ReturnsTableColumn } from "@/components/common/ReturnsTable";
import { MonthlyPayoutChart } from "@/components/home/MonthlyPayoutChart";
import { formatINR, formatLakhs } from "@/lib/formatCurrency";
import {
    BASE_FIRST_MONTH_PAYOUT,
    BASE_INVESTMENT,
    BASE_MONTHLY_INCREASE,
    DURATION_MONTHS,
    INVESTMENT_PLANS,
    type InvestmentPlanRow,
} from "@/lib/data/investmentPlans";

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

/** Homepage section #investment-plans: summary table + month-by-month chart. */
export function InvestmentPlanSection() {
    return (
        <PlanSection
            id="investment-plans"
            enquiryMessage="Hi, I'm interested in the SIRE India Monthly Income Investment Plan."
        >
            <ReturnsTable
                title="Monthly Income Investment Plan"
                badge={`Monthly income from ${formatINR(BASE_FIRST_MONTH_PAYOUT)}`}
                columns={columns}
                rows={INVESTMENT_PLANS}
                getRowKey={(r) => r.investment}
            />

            <p className="mt-8 text-center text-stone-400 max-w-2xl mx-auto text-sm md:text-base">
                Every {formatINR(BASE_INVESTMENT)} invested pays {formatINR(BASE_FIRST_MONTH_PAYOUT)} in the first
                month, and your payout grows by {formatINR(BASE_MONTHLY_INCREASE)} every month for {DURATION_MONTHS}{" "}
                months.
            </p>

            <MonthlyPayoutChart />
        </PlanSection>
    );
}
