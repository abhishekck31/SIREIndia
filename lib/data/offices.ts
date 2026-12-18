/**
 * SIRE India offices and contact numbers — single source of truth.
 * Every address, phone number and WhatsApp link on the site is rendered from this file.
 */

export interface PhoneNumber {
    /** As shown on the page, e.g. "+91 89049 33356". */
    display: string;
    /** tel: link, e.g. "tel:+918904933356". */
    href: string;
}

function phone(display: string): PhoneNumber {
    return { display, href: `tel:${display.replace(/\s+/g, "")}` };
}

export const PHONES = {
    primary: phone("+91 89049 33356"),
    bangalore: phone("+91 88808 39766"),
    bellary: phone("+91 76667 05368"),
    bagalagunte: phone("+91 99454 27666"),
};

/** Primary phone used for "Call now" buttons across the site. */
export const PRIMARY_PHONE = PHONES.primary;

/** WhatsApp number in wa.me format (country code + number, digits only). */
export const WHATSAPP_NUMBER = PRIMARY_PHONE.href.replace(/\D/g, "");

/** wa.me link, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export interface Office {
    id: "registered" | "admin" | "branch-bangalore" | "branch";
    name: string;
    /** Address lines, shown one per line. */
    addressLines: string[];
    phones: PhoneNumber[];
}

export const OFFICES: Office[] = [
    {
        id: "registered",
        name: "Registered Office",
        addressLines: [
            "36/6, SLV Complex, Byandahalli Village,",
            "Kadabagere Post, Dasanapura Hobli,",
            "Bangalore – 562160",
        ],
        phones: [PHONES.primary, PHONES.bangalore],
    },
    {
        id: "admin",
        name: "Admin Office",
        addressLines: [
            "#36, Isiri Enclave, Aluru Main Road,",
            "Kuduregere Village, Dasanapura Hobli,",
            "Bangalore, Karnataka – 562162",
        ],
        phones: [PHONES.primary, PHONES.bangalore],
    },
    {
        id: "branch-bangalore",
        name: "Branch Office (Bangalore)",
        addressLines: [
            "No.02, KNo.1129, 3rd Cross,",
            "Jodidar Lakshmi Narasimha Layout,",
            "Bagalagunte, Bangalore – 560073",
        ],
        phones: [PHONES.primary, PHONES.bagalagunte],
    },
    {
        id: "branch",
        name: "Branch Office (Bellary)",
        addressLines: [
            "2nd Cross, Bankers Colony, Beside Shastri Nagar,",
            "Near SP Circle,",
            "Bellary – 583102",
        ],
        phones: [PHONES.primary, PHONES.bellary],
    },
];

export const REGISTERED_OFFICE = OFFICES[0];

/** Address as a single line (for maps links and plain text). */
export function fullAddress(office: Office): string {
    return office.addressLines.join(" ").replace(/,\s*$/, "").replace(/\s+/g, " ");
}

/** Google Maps search link for the office's address. */
export function directionsLink(office: Office): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(office))}`;
}

/** Where the full list of offices is shown. */
export const OFFICES_SECTION_HREF = "/contact#offices";
