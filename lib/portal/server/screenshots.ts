/** Payment screenshots: checked, then made as small as they can be while the words stay easy to read. */

import sharp from "sharp";
import { shrinkBy } from "../pictureSize";
import { ApiError } from "./errors";

/** Vercel accepts requests up to 4.5 MB. The website shrinks pictures before it sends them. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const FORMATS = ["jpeg", "png", "webp"];
const MAX_PIXELS = 40_000_000;
const MAX_LENGTH = 16_000;
/** From easy to read to just readable. The next one is used only when a busy photo stays too big. */
const QUALITIES = [26, 16, 8];
/** So that every picture also fits in one line (100 KB of text) of a database backup. */
const MAX_STORED_BYTES = 45_000;

/**
 * Draws the picture again as a small AVIF, about 10 KB for a phone screenshot. That drops hidden
 * data such as the place it was taken, and anything that isn't really a picture fails here.
 */
export async function compress(upload: unknown): Promise<Buffer> {
    if (!(upload instanceof Blob) || !upload.size) {
        throw new ApiError("Please add the payment screenshot.", 400, "screenshot");
    }
    try {
        const source = sharp(Buffer.from(await upload.arrayBuffer()), { limitInputPixels: MAX_PIXELS });
        const { format, width, height } = await source.metadata();
        if (!FORMATS.includes(format)) throw new Error(`Not accepted: ${format}`);
        const scale = shrinkBy(width, height, 1400, 640);
        if (Math.max(width, height) * scale > MAX_LENGTH) throw new Error("Too long");
        const longest = Math.round(Math.max(width, height) * scale); // A turned photo has its sides swapped.
        const small = source
            .autoOrient()
            .flatten({ background: "#fff" })
            .resize(longest, longest, { fit: "inside", withoutEnlargement: true });
        let picture: Buffer;
        let next = 0;
        do {
            picture = await small.clone().avif({ quality: QUALITIES[next++], effort: 4 }).toBuffer();
        } while (picture.length > MAX_STORED_BYTES && next < QUALITIES.length);
        return picture;
    } catch {
        throw new ApiError("That file isn't a picture we can open. Please send a JPG or PNG.", 400, "screenshot");
    }
}
