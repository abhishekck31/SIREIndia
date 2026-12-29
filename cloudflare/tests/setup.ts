/** Runs the real Worker with a real, empty D1 database on this computer, and calls the website's API on it. */

import { readFileSync } from "node:fs";
import { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { createTestHarness, unstable_splitSqlQuery as splitSql } from "wrangler";
import type { Instalment, Plan } from "../../lib/portal/types";

const here = new URL("..", import.meta.url).pathname;
const schema = splitSql(readFileSync(`${here}schema.sql`, "utf8"));
const TABLES = ["attempts", "events", "payouts", "screenshots", "proofs", "instalments", "plans", "requests", "banks", "sessions", "accounts", "partners"];
export const SETUP_CODE = "test-setup-code";
const ADDRESS = "http://sireindia.test";
export const TEST_ADDRESS = "http://sireindia-test.example.test";

const site = createTestHarness({
    workers: [{
        config: {
            name: "sireindia",
            main: `${here}worker.ts`,
            compatibility_date: "2026-12-01",
            compatibility_flags: ["nodejs_compat"],
            rules: [{ type: "Data", globs: ["**/*.avif"] }],
            d1_databases: [{ binding: "DB", database_name: "sireindia" }],
            durable_objects: { bindings: [{ name: "PORTAL", class_name: "PortalHelper" }] },
            migrations: [{ tag: "v1", new_sqlite_classes: ["PortalHelper"] }],
            vars: { TESTING: "1", SETUP_CODE, OPEN_PLANS: "card,income" },
        },
    }],
});

let database: D1Database;
type Statement = [sql: string, ...values: (string | number | null)[]];

/** Looks into the database directly. */
export async function run(...statements: Statement[]): Promise<unknown[][]> {
    const results = await database.batch(statements.map(([sql, ...values]) => database.prepare(sql).bind(...values)));
    return results.map((result) => result.results);
}

export const first = async <Row>(...statement: Statement) => (await run(statement))[0][0] as Row | undefined;

export const count = async (table: string, where = "1") =>
    (await first<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`))!.n;

export let admin: Visitor;

/** What every request brings along: the time it is, and settings that differ from the usual ones. */
let now = "";
export let settings: Record<string, string> = {};

/** From now on it is 10:30 AM in India on this day. */
export function goTo(day: string) {
    now = `${day}T10:30:00+05:30`;
}

export function change(changed: Record<string, string>) {
    settings = changed;
}

export const emptyDatabase = () =>
    run(...TABLES.map((name): Statement => [`DROP TABLE IF EXISTS ${name}`]), ...schema.map((sql): Statement => [sql]));

/** Every test starts on 3 January 2027 with an empty database and one admin. */
export function freshDatabase() {
    before(async () => {
        await site.listen();
        ({ DB: database } = await site.getWorker<{ DB: D1Database }>().getEnv());
    });
    after(() => site.close());
    beforeEach(async () => {
        await emptyDatabase();
        goTo("2027-01-03");
        change({});
        admin = new Visitor();
        await admin.post("admin/setup", { code: SETUP_CODE, id: "Owner", name: "Owner", password: "first-secret-1" });
        await admin.post("login", { role: "admin", id: "owner", password: "first-secret-1" });
    });
}

/** Someone with their own browser: keeps cookies and sends them back, as the website's pages do. */
export class Visitor {
    readonly cookies = new Map<string, string>();

    constructor(private readonly address = ADDRESS) {}

    async request(method: string, path: string, body?: BodyInit, headers: Record<string, string> = {}) {
        // Packed here first, so that the size is known, as it is when a browser sends it.
        const packed = body === undefined ? undefined : new Request(ADDRESS, { method: "POST", body });
        const bytes = packed && Buffer.from(await packed.arrayBuffer());
        const response = await site.fetch(`${this.address}/api/portal/${path}`, {
            method, body: bytes,
            headers: {
                cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "),
                "x-test": JSON.stringify({ now, settings }),
                ...(packed && { "content-type": packed.headers.get("content-type")!, "content-length": String(bytes!.length) }),
                ...headers,
            },
        });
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

    private async answer(response: { status: number; json(): Promise<unknown> }, status: number) {
        const body = await response.json();
        assert.equal(response.status, status, JSON.stringify(body));
        return body;
    }

    async months(): Promise<Instalment[]> {
        return ((await this.get("dashboard")) as { plans: Plan[] }).plans[0].instalments;
    }

    /** Cash or a cheque, for oneself or as the office (admin/pay). Without a picture unless one is given. */
    async payOtherwise(path: string, method: string, transactionId = "", status = 200, upload?: Buffer): Promise<number> {
        const form = new FormData();
        form.set("method", method);
        form.set("transactionId", transactionId);
        if (upload) form.set("screenshot", new Blob([new Uint8Array(upload)]), "photo.png");
        return (await this.post(path, form, status)).proofId;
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
