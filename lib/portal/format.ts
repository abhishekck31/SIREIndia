import type { PartnerKind, PlanKind } from "@/lib/portal/api";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

export const PLAN_NAME: Record<PlanKind, string> = { card: "Card Scheme", income: "Monthly Income Plan" };
export const PARTNER_KIND_NAME: Record<PartnerKind, string> = { employee: "Employee", partner: "Partner" };

/** "2027-01-05" -> "05 Jan 2027". Never goes through a time zone, so the day can't shift. */
export function formatDay(iso: string | null): string {
    if (!iso) return "–";
    const [year, month, day] = iso.slice(0, 10).split("-");
    return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
}

/** "2027-02-01" -> "February 2027" */
export function formatMonth(iso: string): string {
    const [year, month] = iso.split("-");
    return `${LONG_MONTHS[Number(month) - 1]} ${year}`;
}

/** Moves "2027-01-01" by whole months and returns "2027-02". */
export function shiftMonth(iso: string, by: number): string {
    const [year, month] = iso.split("-").map(Number);
    const index = year * 12 + month - 1 + by;
    return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
}

/** The server sends India time, such as 2027-01-05T10:30:00+05:30. */
export function formatTime(iso: string): string {
    const [hour, minute] = iso.slice(11, 16).split(":").map(Number);
    return `${formatDay(iso)}, ${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

/** "+919999999999" -> "+91 99999 99999" */
export const formatMobile = (mobile: string) => mobile.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

export const firstName = (name: string) => name.split(" ")[0];

/** Groups an account number in fours, so it is easier to copy by hand. */
export const formatAccountNumber = (number: string) => number.replace(/(\d{4})(?=\d)/g, "$1 ");
