/** Slows down password guessing and form spam. */

import { ApiError } from "./errors";
import { run, type Statement } from "./store";

export interface Limit {
    key: string;
    tries: number;
    minutes: number;
}

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

/** Counts one try against each limit, or refuses when one is used up. Counting comes first, so many tries at once don't slip through. */
export async function countTry(...limits: Limit[]): Promise<void> {
    const recent = "SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?";
    const results = await run(
        ["DELETE FROM attempts WHERE at < ?", ago(24 * 60)],
        ...limits.flatMap(({ key, tries, minutes }): Statement[] => [
            [recent, key, ago(minutes)],
            [`INSERT INTO attempts (key, at) SELECT ?, ? WHERE (${recent}) < ?`, key, ago(0), key, ago(minutes), tries],
        ]),
    );
    limits.forEach(({ tries, minutes }, i) => {
        const [{ n }] = results[1 + i * 2] as { n: number }[];
        if (n >= tries) throw new ApiError(`Too many tries. Please wait ${minutes} minutes and try again.`, 429);
    });
}

/** After the right password: forget every try with this key. */
export const forgetTries = (key: string): Statement => ["DELETE FROM attempts WHERE key = ?", key];

/** After the right password: take back only this try. */
export const forgetLastTry = (key: string): Statement => [
    "DELETE FROM attempts WHERE id = (SELECT MAX(id) FROM attempts WHERE key = ?)", key,
];
