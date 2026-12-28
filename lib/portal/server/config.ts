/** Settings from the website's environment variables (cloudflare/README.md lists them). */

const text = (name: string) => (process.env[name] ?? "").trim();

function whole(name: string, normal: number, low: number, high: number): number {
    const raw = text(name);
    const value = raw ? Number(raw) : normal;
    if (!Number.isInteger(value) || value < low || value > high) {
        throw new Error(`${name} must be a whole number from ${low} to ${high}.`);
    }
    return value;
}

export function config() {
    const storeUrl = text("PORTAL_STORE_URL");
    return {
        storeUrl,
        storeKey: text("PORTAL_STORE_KEY"),
        /** The database runs on this computer, so it holds no real customers. */
        isLocal: /^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(storeUrl),
        upiId: text("UPI_ID"),
        upiName: text("UPI_NAME") || "SIRE India",
        bank: {
            holder: text("BANK_ACCOUNT_NAME"),
            bankName: text("BANK_NAME"),
            number: text("BANK_ACCOUNT_NUMBER"),
            ifsc: text("BANK_IFSC"),
        },
        cardDueDay: whole("CARD_DUE_DAY", 5, 1, 28),
        payoutStartMonths: whole("PAYOUT_START_MONTHS", 1, 0, 12),
        payoutEarlyDays: whole("PAYOUT_EARLY_DAYS", 3, 0, 31),
        newPasswordAtFirstLogin: text("NEW_PASSWORD_AT_FIRST_LOGIN") !== "0",
    };
}
