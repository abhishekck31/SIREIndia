/** Payment screenshots: checked, then made as small as they can be while the words stay easy to read. */

import encodeAvif, { init as initAvif } from "@jsquash/avif/encode";
import avifWasm from "@jsquash/avif/codec/enc/avif_enc.wasm";
import decodeJpeg, { init as initJpeg } from "@jsquash/jpeg/decode";
import jpegWasm from "@jsquash/jpeg/codec/dec/mozjpeg_dec.wasm";
import decodePng, { init as initPng } from "@jsquash/png/decode";
// @ts-expect-error -- its types describe the functions inside, not the module itself
import pngWasm from "@jsquash/png/codec/pkg/squoosh_png_bg.wasm";
import resize, { initResize } from "@jsquash/resize";
// @ts-expect-error -- the same
import resizeWasm from "@jsquash/resize/lib/resize/pkg/squoosh_resize_bg.wasm";
import { shrinkBy } from "../../lib/portal/pictureSize";
import { ApiError } from "./errors";

/** The website shrinks pictures before it sends them, so this is far more than it needs. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
/** Bigger ones don't fit in the helper's memory once they are unpacked. */
const MAX_PIXELS = 12_000_000;
/** From easy to read to just readable. The next one is used only when a busy photo stays too big. */
const QUALITIES = [26, 16, 8];
/** So that every picture also fits in one line (100 KB of text) of a database backup. */
const MAX_STORED_BYTES = 45_000;

// The decoders hand their result over in this browser type, which Workers don't have.
(globalThis as { ImageData?: unknown }).ImageData ??= class {
    constructor(readonly data: Uint8ClampedArray, readonly width: number, readonly height: number) {}
};

let ready: Promise<unknown> | undefined;
const prepare = () => (ready ??= Promise.all([initAvif(avifWasm), initJpeg(jpegWasm), initPng(pngWasm), initResize(resizeWasm)]));

/** Reads the size from the file's first part, before anything is unpacked. */
function measure(file: DataView): { type: "png" | "jpeg"; pixels: number } | null {
    if (file.byteLength > 24 && file.getUint32(0) === 0x89504e47) {
        return { type: "png", pixels: file.getUint32(16) * file.getUint32(20) };
    }
    if (file.byteLength < 4 || file.getUint16(0) !== 0xffd8) return null;
    for (let at = 2; at + 9 < file.byteLength; at += 2 + file.getUint16(at + 2)) {
        const marker = file.getUint16(at);
        if (marker < 0xff01) return null;
        const isFrame = marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker);
        if (isFrame) return { type: "jpeg", pixels: file.getUint16(at + 5) * file.getUint16(at + 7) };
    }
    return null;
}

/** See-through parts become white. */
function flatten({ data }: ImageData): void {
    for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3];
        if (alpha === 255) continue;
        for (let c = 0; c < 3; c++) data[i + c] = (data[i + c] * alpha + 255 * (255 - alpha)) / 255;
        data[i + 3] = 255;
    }
}

/**
 * Draws the picture again as a small AVIF, about 10 KB for a phone screenshot. That drops hidden
 * data such as the place it was taken, and anything that isn't really a picture fails here.
 */
export async function compress(upload: unknown): Promise<Uint8Array> {
    if (!(upload instanceof Blob) || !upload.size) {
        throw new ApiError("Please add the payment screenshot.", 400, "screenshot");
    }
    try {
        const file = await upload.arrayBuffer();
        const size = measure(new DataView(file));
        if (!size || !size.pixels || size.pixels > MAX_PIXELS) throw new Error("Not a picture that fits");
        await prepare();
        let picture = size.type === "png" ? await decodePng(file) : await decodeJpeg(file, { preserveOrientation: true });
        flatten(picture);
        const scale = shrinkBy(picture.width, picture.height, 1400, 640);
        if (scale < 1) {
            picture = await resize(picture, {
                width: Math.round(picture.width * scale), height: Math.round(picture.height * scale), method: "catrom",
            });
        }
        let small: ArrayBuffer;
        let next = 0;
        do {
            small = await encodeAvif(picture, { quality: QUALITIES[next++], speed: 6 });
        } while (small.byteLength > MAX_STORED_BYTES && next < QUALITIES.length);
        return new Uint8Array(small);
    } catch (problem) {
        console.warn("A screenshot was refused:", problem);
        throw new ApiError("That file isn't a picture we can open. Please send a JPG or PNG.", 400, "screenshot");
    }
}
