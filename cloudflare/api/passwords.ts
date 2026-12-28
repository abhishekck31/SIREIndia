import { Buffer } from "node:buffer";
import { createHash, randomBytes, randomInt, scrypt, timingSafeEqual } from "node:crypto";
import { ApiError } from "./errors";

// 32 MB of memory and three passes for every guess, as OWASP recommends for scrypt.
const COST = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

function derive(password: string, salt: Buffer): Promise<Buffer> {
    return new Promise((done, fail) =>
        scrypt(password.normalize("NFKC"), salt, 32, COST, (error, key) => (error ? fail(error) : done(key))),
    );
}

export async function hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16);
    return `scrypt$${salt.toString("base64")}$${(await derive(password, salt)).toString("base64")}`;
}

/** With no stored password it still takes as long, so an answer's speed doesn't tell which IDs exist. */
export async function passwordMatches(password: string, stored: string | undefined): Promise<boolean> {
    const [, salt, key] = (stored ?? `scrypt$${"A".repeat(24)}$${"A".repeat(43)}=`).split("$");
    const same = timingSafeEqual(await derive(password, Buffer.from(salt, "base64")), Buffer.from(key, "base64"));
    return same && stored !== undefined;
}

const digest = (text: string) => createHash("sha256").update(text).digest();

/** Compares two secrets without telling, by its speed, how much of them is the same. */
export const sameSecret = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

const COMMON =
    /^(password|passw0rd|p@ssword|p@ssw0rd|qwerty|qwertyuiop|iloveyou|sunshine|princess|football|baseball|superman|welcome|admin|administrator|letmein|india|indian|sireindia|sire|abcdefgh|abcd|asdfghjkl|1qaz2wsx|1q2w3e4r)[\d@!#._-]*$/i;

export function checkNewPassword(password: string, loginId: string): void {
    const problem =
        password.length < 8 ? "Please use at least 8 characters."
        : /^\d+$/.test(password) ? "Please don't use only numbers."
        : COMMON.test(password) || password.toLowerCase().includes(loginId.toLowerCase()) ? "That password is easy to guess. Please choose another."
        : "";
    if (problem) throw new ApiError(problem, 400, "new");
}

/** Easy to read out on the phone: no 0/o, 1/l/i. */
export function newPassword(): string {
    const letters = "abcdefghjkmnpqrstuvwxyz23456789";
    const group = () => Array.from({ length: 4 }, () => letters[randomInt(letters.length)]).join("");
    return `${group()}-${group()}-${group()}`;
}
