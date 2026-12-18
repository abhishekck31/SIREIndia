/**
 * SIRE India Card Scheme (monthly savings + bonus) — single source of truth.
 *
 * Change the constants below; every value in the Card Scheme section (homepage #card-scheme) is calculated from them.
 * Rule: pay a fixed amount every month for DURATION_MONTHS months, then receive a bonus of
 * BONUS_MULTIPLIER × the monthly amount at the end.
 */

/** Number of monthly payments. */
export const DURATION_MONTHS = 9;

/** Bonus = BONUS_MULTIPLIER × monthly payment. */
export const BONUS_MULTIPLIER = 3;

/** Monthly plan amounts shown in the table (in ₹). */
export const MONTHLY_AMOUNTS = [1000, 2000, 3000, 4000, 5000, 6000, 10000];

export interface CardSchemeRow {
    monthlyPayment: number;
    durationMonths: number;
    totalPaid: number;
    bonus: number;
    totalReceived: number;
}

export function calculateCardScheme(monthlyPayment: number): CardSchemeRow {
    const totalPaid = monthlyPayment * DURATION_MONTHS;
    const bonus = monthlyPayment * BONUS_MULTIPLIER;
    return {
        monthlyPayment,
        durationMonths: DURATION_MONTHS,
        totalPaid,
        bonus,
        totalReceived: totalPaid + bonus,
    };
}

export const CARD_SCHEME_PLANS: CardSchemeRow[] = MONTHLY_AMOUNTS.map(calculateCardScheme);
