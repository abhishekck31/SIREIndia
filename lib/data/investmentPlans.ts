/**
 * Monthly Income Investment Plan — single source of truth.
 *
 * Change the constants below; every value in the "Monthly Income Investment Plan" section
 * (summary table, month-by-month chart, notes) is calculated from them.
 * Rule: an investment of BASE_INVESTMENT pays BASE_FIRST_MONTH_PAYOUT in month 1, and the
 * monthly payout increases by BASE_MONTHLY_INCREASE every month after that, for
 * DURATION_MONTHS months. Other investment amounts scale proportionally.
 */

/** Reference investment the base values below apply to (₹1,00,000). */
export const BASE_INVESTMENT = 100000;

/** Payout in month 1 for BASE_INVESTMENT. */
export const BASE_FIRST_MONTH_PAYOUT = 7200;

/** Amount the monthly payout grows by each month, for BASE_INVESTMENT. */
export const BASE_MONTHLY_INCREASE = 200;

/** Number of monthly payouts. */
export const DURATION_MONTHS = 20;

/** Investment options shown in the table and the month-by-month chart (in ₹). */
export const INVESTMENT_AMOUNTS = [100000, 200000, 500000, 1000000];

export interface InvestmentPlanRow {
    investment: number;
    firstMonthPayout: number;
    monthlyIncrease: number;
    lastMonthPayout: number;
    totalPayout: number;
}

export interface MonthlyPayout {
    month: number;
    payout: number;
    /** Total received up to and including this month. */
    cumulative: number;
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

/** Month-by-month payouts for one investment amount (DURATION_MONTHS rows). */
export function getMonthlySchedule(investment: number): MonthlyPayout[] {
    const { firstMonthPayout, monthlyIncrease } = calculateInvestmentPlan(investment);
    let cumulative = 0;
    return Array.from({ length: DURATION_MONTHS }, (_, i) => {
        const payout = firstMonthPayout + monthlyIncrease * i;
        cumulative += payout;
        return { month: i + 1, payout, cumulative };
    });
}

export const INVESTMENT_PLANS: InvestmentPlanRow[] = INVESTMENT_AMOUNTS.map(calculateInvestmentPlan);
