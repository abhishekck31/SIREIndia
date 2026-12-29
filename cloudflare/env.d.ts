/** What Cloudflare hands to the Worker (see wrangler.jsonc and README.md). */
declare namespace Cloudflare {
    interface Env {
        ASSETS: Fetcher;
        DB: D1Database;
        PORTAL: DurableObjectNamespace;
        SETUP_CODE?: string;
        UPI_ID?: string;
        UPI_NAME?: string;
        BANK_ACCOUNT_NAME?: string;
        BANK_NAME?: string;
        BANK_ACCOUNT_NUMBER?: string;
        BANK_IFSC?: string;
        CARD_DUE_DAY?: string;
        PAYOUT_START_MONTHS?: string;
        PAYOUT_EARLY_DAYS?: string;
        NEW_PASSWORD_AT_FIRST_LOGIN?: string;
        /** Only on the test address: pretend it is this moment, allow made-up customers and open every plan. */
        DEMO_NOW?: string;
        /** Only in the automatic tests on a computer: a request may bring its own time and settings. */
        TESTING?: string;
        /** Only in the automatic tests: the plans that are open, in place of open-plans.json. */
        OPEN_PLANS?: string;
    }
}

/** Workers have no pictures of their own; api/screenshots.ts adds this small stand-in for the decoders. */
declare class ImageData {
    constructor(data: Uint8ClampedArray, width: number, height: number);
    readonly data: Uint8ClampedArray;
    readonly width: number;
    readonly height: number;
}

declare module "*.wasm" {
    const wasm: WebAssembly.Module;
    export default wasm;
}

declare module "*.avif" {
    const bytes: ArrayBuffer;
    export default bytes;
}
