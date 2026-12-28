/** Runs the real Worker with a real, empty D1 database on this computer, and calls the website's API on it. */

import { readFileSync } from "node:fs";
import { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { createTestHarness, unstable_splitSqlQuery as splitSql } from "wrangler";
import { handle } from "../../lib/portal/server/handler";
import { hashPassword } from "../../lib/portal/server/passwords";
import { clock } from "../../lib/portal/server/rules";
import { first, run, type Statement } from "../../lib/portal/server/store";
import type { Dashboard, Instalment } from "./types";

const here = new URL("..", import.meta.url).pathname;
const schema = splitSql(readFileSync(`${here}schema.sql`, "utf8")).map((sql): Statement => [sql]);
const TABLES = ["attempts", "events", "payouts", "screenshots", "proofs", "instalments", "plans", "requests", "banks", "sessions", "accounts"];

export let admin: Visitor;

/** Every test starts on 3 January 2027 with an empty database and one admin. */
export function freshDatabase() {
    const worker = createTestHarness({
        workers: [{
            config: {
                name: "store", main: `${here}store.js`, compatibility_date: "2026-12-01",
                d1_databases: [{ binding: "DB", database_name: "sireindia" }], vars: { STORE_KEY: "test-only" },
            },
        }],
    });
    before(async () => {
        const { url } = await worker.listen();
        const { STORE_KEY } = await worker.getWorker().getEnv(); // A key in .dev.vars wins over "test-only".
        Object.assign(process.env, { PORTAL_STORE_URL: url.href, PORTAL_STORE_KEY: STORE_KEY });
    });
    after(() => worker.close());
    beforeEach(async () => {
        await run(...TABLES.map((name): Statement => [`DROP TABLE IF EXISTS ${name}`]), ...schema);
        goTo("2027-01-03");
        await run([
            "INSERT INTO accounts (login_id, role, name, password, created_at) VALUES ('owner', 'admin', 'Owner', ?, '')",
            await hashPassword("owner-pass-1"),
        ]);
        admin = new Visitor();
        await admin.post("login", { role: "admin", id: "owner", password: "owner-pass-1" });
    });
}

/** From now on it is 10:30 AM in India on this day. */
export function goTo(day: string) {
    clock.now = () => new Date(`${day}T10:30:00+05:30`);
}

/** Someone with their own browser: keeps cookies and sends them back, as the website's pages do. */
export class Visitor {
    readonly cookies = new Map<string, string>();

    async request(method: string, path: string, body?: BodyInit, headers: Record<string, string> = {}): Promise<Response> {
        const response = await handle(
            new Request(`http://localhost:3000/api/portal/${path}`, {
                method, body,
                headers: { cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "), ...headers },
            }),
        );
        for (const line of response.headers.getSetCookie()) {
            const [, name, value] = line.match(/^([^=]+)=([^;]*)/)!;
            this.cookies.set(name, value);
        }
        return response;
    }

    // Tests read many shapes of answer; the pages have the real types.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async get(path: string, status = 200): Promise<any> {
        return this.answer(await this.request("GET", path), status);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async post(path: string, data: object | FormData = {}, status = 200): Promise<any> {
        if (!this.cookies.has("sire_csrf")) await this.get("me");
        const body = data instanceof FormData ? data : JSON.stringify(data);
        return this.answer(await this.request("POST", path, body, { "x-csrftoken": this.cookies.get("sire_csrf")! }), status);
    }

    private async answer(response: Response, status: number) {
        const body = await response.json();
        assert.equal(response.status, status, JSON.stringify(body));
        return body;
    }

    async months(): Promise<Instalment[]> {
        return ((await this.get("dashboard")) as Dashboard).plans[0].instalments;
    }

    /** Sends the screenshot and transaction ID. Returns the proof's id when it was taken. */
    async pay(instalmentId: number, transactionId = "123456789012", status = 200, upload?: Buffer): Promise<number> {
        const form = new FormData();
        form.set("transactionId", transactionId);
        form.set("screenshot", new Blob([new Uint8Array(upload ?? (await picture()))]), "shot.png");
        await this.post(`pay/${instalmentId}`, form, status);
        return (await first<{ id: number }>("SELECT MAX(id) AS id FROM proofs"))!.id;
    }
}

export const picture = (width = 300, height = 500, format: "png" | "jpeg" = "png") =>
    sharp({ create: { width, height, channels: 3, background: "white" } }).withExif({ IFD0: { Copyright: "hidden" } }).toFormat(format).toBuffer();

/** Asks for an account, has it approved, logs in and chooses a password. */
export async function customer(name = "Ramesh K.", plan = "card", amount = 5000, mobile = "9999999999") {
    const visitor = new Visitor();
    await visitor.post("requests", { name, mobile, plan, amount });
    const { id } = (await first<{ id: number }>("SELECT MAX(id) AS id FROM requests"))!;
    const made = await admin.post(`admin/requests/${id}/approve`);
    await visitor.post("login", { id: made.customer.id, password: made.password });
    await visitor.post("password", { current: made.password, new: "my-own-secret" });
    return { visitor, loginId: made.customer.id as string };
}

export const count = async (table: string, where = "1") =>
    (await first<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`))!.n;
