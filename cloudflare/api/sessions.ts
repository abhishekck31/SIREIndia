import { createHash, randomBytes } from "node:crypto";
import { first, run, type Statement } from "./store";

const HOURS = 12;
export const SESSION_SECONDS = HOURS * 60 * 60;

export interface Account {
    id: number;
    login_id: string;
    role: "customer" | "admin";
    name: string;
    mobile: string;
    password: string;
    must_change_password: number;
    partner_id: number | null;
}

const hash = (token: string) => createHash("sha256").update(token).digest("hex");
const now = () => new Date().toISOString();

/** Returns the value for the cookie. Only its hash is stored. */
export async function startSession(accountId: number): Promise<string> {
    const token = randomBytes(32).toString("base64url");
    const until = new Date(Date.now() + SESSION_SECONDS * 1000).toISOString();
    await run(
        ["DELETE FROM sessions WHERE expires_at < ?", now()],
        ["INSERT INTO sessions (token_hash, account_id, expires_at) VALUES (?, ?, ?)", hash(token), accountId, until],
    );
    return token;
}

export async function signedInAccount(token: string | undefined): Promise<Account | undefined> {
    if (!token) return undefined;
    return first<Account>(
        "SELECT a.* FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.token_hash = ? AND s.expires_at > ?",
        hash(token), now(),
    );
}

export const endSession = (token: string): Statement => ["DELETE FROM sessions WHERE token_hash = ?", hash(token)];

/** Logs the person out on every device, except the one with this cookie. */
export const endOtherSessions = (accountId: number, keep = ""): Statement => [
    "DELETE FROM sessions WHERE account_id = ? AND token_hash <> ?", accountId, hash(keep),
];
