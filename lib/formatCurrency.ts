/** Indian-style rupee formatting: 100000 -> "₹1,00,000". */
export function formatINR(amount: number): string {
    return "₹" + Math.round(amount).toLocaleString("en-IN");
}

/** Short lakh notation: 100000 -> "1 L", 250000 -> "2.5 L", 1000000 -> "10 L". */
export function formatLakhs(amount: number): string {
    return `${Number((amount / 100000).toFixed(2))} L`;
}
