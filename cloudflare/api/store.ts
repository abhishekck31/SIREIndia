/** Runs SQL on the Cloudflare D1 database. */

import { env } from "cloudflare:workers";
import { ApiError, alreadyChanged } from "./errors";

type Value = string | number | null;
export type Statement = [sql: string, ...values: Value[]];

/**
 * Runs the statements in order as one unit: either all of them happen or none does.
 * Returns each statement's rows.
 */
export async function run(...statements: Statement[]): Promise<unknown[][]> {
    try {
        const results = await env.DB.batch(statements.map(([sql, ...values]) => env.DB.prepare(sql).bind(...values)));
        return results.map((result) => result.results);
    } catch (problem) {
        const text = problem instanceof Error ? problem.message : String(problem);
        if (/malformed JSON|UNIQUE constraint failed/.test(text)) throw alreadyChanged();
        console.error("The database refused:", text);
        throw new ApiError("The records could not be saved or read. Please try again in a little while.", 503);
    }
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
