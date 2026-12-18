/**
 * Village Outlet™ — a brand of SIRE INDIA INFRA TECH LLP.
 * Content for the /village-outlet page, taken from the Village Outlet
 * company profile, product profile and brand posters.
 *
 * Franchise figures come from the client's franchise posters (see FRANCHISE_PACKAGES).
 * Profit margin and outlet size are left out because the brand material disagrees.
 */

import { PHONES, whatsappLink, type PhoneNumber } from "@/lib/data/offices";

export const VILLAGE_OUTLET = {
    name: "Village Outlet",
    company: "SIRE INDIA INFRA TECH LLP",
    tagline: "Empowering Rural India",
    headline: "One Stop Shop for Farmers, Animal Care & Rural Needs",
    kannadaTagline: "ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿಗೆ ನಮ್ಮ ಸಹಯೋಗ",
    promise: "Right Product. Reliable Guidance. Convenient Farming Solutions.",
    email: "villageoutlet.info@gmail.com",
    website: "www.sireindia.com/village-outlet",
    websiteUrl: "https://www.sireindia.com/village-outlet",
};

/** Numbers printed on the Village Outlet brand material (both are SIRE India numbers). */
export const VILLAGE_OUTLET_PHONES: PhoneNumber[] = [PHONES.bangalore, PHONES.primary];

export const villageOutletWhatsapp = (topic: "franchise" | "products") =>
    whatsappLink(
        topic === "franchise"
            ? "Hi, I'm interested in the Village Outlet franchise. Please share the details."
            : "Hi, I'd like to know about products available at Village Outlet."
    );

export type DepartmentIcon =
    | "seeds"
    | "organic"
    | "bio"
    | "fertilizer"
    | "protection"
    | "irrigation"
    | "feed"
    | "vet";

export interface Department {
    icon: DepartmentIcon;
    title: string;
    summary: string;
    items: string[];
}

/** The eight product departments, from the Village Outlet product profile. */
export const DEPARTMENTS: Department[] = [
    {
        icon: "seeds",
        title: "Seeds & Planting Material",
        summary: "Field crops, pulses, oilseeds, vegetables, fruits and fodder, with help choosing the right variety for the season.",
        items: ["Paddy, maize, ragi, jowar & bajra", "Red, green, black & Bengal gram", "Tomato, chilli, brinjal, beans & more", "Fodder seeds & nursery supplies"],
    },
    {
        icon: "organic",
        title: "Organic Products",
        summary: "Inputs that build soil organic matter and support sustainable, integrated farming.",
        items: ["Vermicompost & farmyard manure", "Neem cake & oil cakes", "Humic, fulvic & seaweed products", "Cocopeat & organic mulch"],
    },
    {
        icon: "bio",
        title: "Bio Products",
        summary: "Beneficial microorganisms for nutrient availability and biological crop protection.",
        items: ["Rhizobium, Azotobacter, Azospirillum", "PSB, KSB & mycorrhiza (VAM)", "Trichoderma & Pseudomonas", "Crop-residue decomposers"],
    },
    {
        icon: "fertilizer",
        title: "Fertilizers & Nutrients",
        summary: "Primary, secondary and micronutrients for soil application, foliar use and fertigation.",
        items: ["Urea, DAP, MOP, SSP & NPK", "Water-soluble grades (19:19:19 and more)", "Calcium, magnesium & sulphur", "Zinc, boron, iron & other micronutrients"],
    },
    {
        icon: "protection",
        title: "Pesticides & Crop Protection",
        summary: "Registered products for insects, weeds and diseases, sold with label-based guidance.",
        items: ["Insecticides, fungicides & herbicides", "Seed-treatment products", "Hand, battery & power sprayers", "Gloves, masks & protective gear"],
    },
    {
        icon: "irrigation",
        title: "Drip Irrigation & Water",
        summary: "Efficient water delivery for every field, from components to layout and installation support.",
        items: ["Drip pipes, drippers & fittings", "Screen, disc & sand filters", "Mini sprinklers & rain guns", "Fertigation, pumps & water tanks"],
    },
    {
        icon: "feed",
        title: "Animal Feeds & Nutrition",
        summary: "Feed for dairy, poultry, goat, sheep, pig and fish farmers, for every growth stage.",
        items: ["Cattle & buffalo feed, calf starter", "Broiler & layer feed", "Goat, sheep, pig & fish feed", "Mineral mixtures & supplements"],
    },
    {
        icon: "vet",
        title: "Veterinary & Animal Healthcare",
        summary: "Animal-health products through licensed suppliers and authorised channels.",
        items: ["Deworming & parasite control", "Udder care & milking hygiene", "Poultry health & farm hygiene", "Syringes, feeders & drinkers"],
    },
];

/** Other verticals shown on the Village Outlet brand material. */
export const MORE_VERTICALS = [
    { title: "Grocery & Daily Essentials", items: "Rice, pulses, edible oils, packaged food and daily needs" },
    { title: "Household Products", items: "Kitchen essentials, home care and utilities" },
    { title: "Rural & Local Products", items: "Agriculture tools, rural goods and local products" },
];

export const CUSTOMER_GROUPS = [
    "Crop farmers",
    "Organic farmers",
    "Horticulture growers",
    "Dairy farmers",
    "Poultry farmers",
    "Goat & sheep farmers",
    "Fish farmers",
    "Nurseries",
    "FPOs & cooperatives",
    "Retailers & agri-entrepreneurs",
];

export const SERVICES = [
    "Seasonal seed and fertilizer availability updates",
    "Soil-testing service coordination",
    "Drip installation and maintenance coordination",
    "Livestock feed planning and veterinary referrals",
    "Product demonstrations and farmer awareness programmes",
    "Bulk orders for FPOs, dairy and poultry farms",
    "WhatsApp product enquiries and orders",
    "Product information in the local language",
];

export type FranchisePackage = {
    title: string;
    tagline: string;
    priceLabel: string;
    price: string;
    priceNote: string;
    groups: { icon: DepartmentIcon; title: string; items: string[] }[];
    whyChoose: string[];
};

// Source: Village Outlet franchise posters shared by the client (Dec 2026).
// The bio/organic setup cost is the corrected ₹15 Lakhs the client gave, not the poster's figure.
export const FRANCHISE_PACKAGES: FranchisePackage[] = [
    {
        title: "Veterinary Feed Supplements & Drip Irrigation Products",
        tagline: "Healthy animals, healthy business. Water every drop, grow more.",
        priceLabel: "Franchise fee",
        price: "₹8 Lakhs",
        priceNote: "Excluding GST",
        groups: [
            {
                icon: "vet",
                title: "Veterinary feed supplements",
                items: [
                    "Animal feed supplements",
                    "Mineral mixtures & tonics",
                    "Vitamins & healthcare products",
                    "Livestock nutrition solutions",
                ],
            },
            {
                icon: "irrigation",
                title: "Drip irrigation products",
                items: [
                    "Drip irrigation systems",
                    "Drip pipes & fittings",
                    "Micro sprinklers",
                    "Complete irrigation solutions",
                ],
            },
        ],
        whyChoose: [
            "Trusted brand with strong market demand",
            "Growing opportunities in agriculture & animal care",
            "Comprehensive training & support",
            "Marketing & sales support",
            "Attractive business growth potential",
        ],
    },
    {
        title: "Agriculture Bio Products & Organic Products",
        tagline: "Farm to family. Organic today, healthy tomorrow.",
        priceLabel: "Business setup cost",
        price: "₹15 Lakhs",
        priceNote: "Excluding GST & franchise fee",
        groups: [
            {
                icon: "organic",
                title: "Our franchisee model",
                items: [
                    "Ready-made outlet setup & branding",
                    "Wide range of agriculture bio products & organic products",
                    "Marketing support & digital promotion",
                    "Training & business development support",
                    "Attractive business growth plan",
                ],
            },
            {
                icon: "bio",
                title: "Our services",
                items: [
                    "Organic fertilizers & bio products",
                    "Bio pesticides & plant growth promoters",
                    "Seeds & agricultural inputs",
                    "Organic food products",
                    "Gardening & home agriculture products",
                ],
            },
        ],
        whyChoose: [
            "Growing demand for organic products",
            "Strong brand support",
            "Low operational cost",
            "Contribution to farmers & society",
        ],
    },
];

export const FRANCHISE_HIGHLIGHTS = [
    "Proven business model",
    "High growth potential",
    "Complete product range",
    "Training & marketing support",
    "Pan India expansion plan",
];

export const EXPANSION = ["Karnataka", "South India", "Pan-India"];
