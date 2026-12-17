/**
 * Monthly Income Investment Plan — single source of truth.
 *
 * Change the constants below; every value on /investment-plans is calculated from them.
 * Rule: an investment of BASE_INVESTMENT pays BASE_FIRST_MONTH_PAYOUT in month 1, and the
 * monthly payout increases by BASE_MONTHLY_INCREASE every month after that.
 * Other investment amounts scale proportionally.
 */

/** Reference investment the base values below apply to (₹1,00,000). */
export const BASE_INVESTMENT = 100000;

/** Payout in month 1 for BASE_INVESTMENT. */
export const BASE_FIRST_MONTH_PAYOUT = 7200;

/** Amount the monthly payout grows by each month, for BASE_INVESTMENT. */
export const BASE_MONTHLY_INCREASE = 200;

/** Number of monthly payouts shown in the table. */
export const DURATION_MONTHS = 12;

/** Investment options shown in the table (in ₹). */
export const INVESTMENT_AMOUNTS = [100000, 200000, 500000, 1000000];

export interface InvestmentPlanRow {
    investment: number;
    firstMonthPayout: number;
    monthlyIncrease: number;
    lastMonthPayout: number;
    totalPayout: number;
}

export function calculateInvestmentPlan(investment: number): InvestmentPlanRow {
    const scale = investment / BASE_INVESTMENT;
    const firstMonthPayout = BASE_FIRST_MONTH_PAYOUT * scale;
    const monthlyIncrease = BASE_MONTHLY_INCREASE * scale;
    const lastMonthPayout = firstMonthPayout + monthlyIncrease * (DURATION_MONTHS - 1);
    // Sum of an arithmetic series: n * first + increase * (0 + 1 + … + (n - 1))
    const totalPayout =
        DURATION_MONTHS * firstMonthPayout +
        (monthlyIncrease * DURATION_MONTHS * (DURATION_MONTHS - 1)) / 2;

    return { investment, firstMonthPayout, monthlyIncrease, lastMonthPayout, totalPayout };
}

export const INVESTMENT_PLANS: InvestmentPlanRow[] = INVESTMENT_AMOUNTS.map(calculateInvestmentPlan);
