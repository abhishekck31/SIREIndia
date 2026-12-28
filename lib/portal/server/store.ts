/** Talks to the Cloudflare D1 database through its Worker (cloudflare/store.js). */

import { config } from "./config";
import { ApiError, alreadyChanged } from "./errors";

type Value = string | number | null;
export type Statement = [sql: string, ...values: Value[]];

/**
 * Runs the statements in order as one unit: either all of them happen or none does.
 * Returns each statement's rows.
 */
export async function run(...statements: Statement[]): Promise<unknown[][]> {
    const { storeUrl, storeKey } = config();
    let response: Response;
    let body: { results?: unknown[][]; error?: string };
    try {
        response = await fetch(storeUrl, {
            method: "POST",
            headers: { Authorization: `Bearer ${storeKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({ statements }),
            cache: "no-store",
            signal: AbortSignal.timeout(15_000),
        });
        body = await response.json();
    } catch (problem) {
        console.error("Portal database can't be reached:", problem);
        throw new ApiError("We can't reach the records right now. Please try again in a little while.", 503);
    }
    if (body.results) return body.results;
    if (/malformed JSON|UNIQUE constraint failed/.test(body.error ?? "")) throw alreadyChanged();
    console.error("Portal database refused:", response.status, body.error);
    throw new ApiError("The records could not be saved or read. Please try again in a little while.", 503);
}

export async function rows<Row>(...statement: Statement): Promise<Row[]> {
    return (await run(statement))[0] as Row[];
}

export async function first<Row>(...statement: Statement): Promise<Row | undefined> {
    return (await rows<Row>(...statement))[0];
}

/**
 * Stops the whole run unless this query finds a row, so two people pressing the same
 * button can't both succeed. SQL has no "stop here", but json() of a wrong text is an error.
 */
export function mustFind(query: string, ...values: Value[]): Statement {
    return [`SELECT CASE WHEN EXISTS (${query}) THEN 1 ELSE json('stop') END`, ...values];
}
