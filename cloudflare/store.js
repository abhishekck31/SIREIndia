/**
 * The only door to the SIRE India database.
 *
 * The website's server sends a list of SQL statements with the secret STORE_KEY. They run
 * together: if one fails, none of them happens. Browsers never talk to this address.
 */

const encoder = new TextEncoder();

async function sameKey(given, expected) {
    const [a, b] = await Promise.all([given, expected].map((key) => crypto.subtle.digest('SHA-256', encoder.encode(key))));
    return crypto.subtle.timingSafeEqual(a, b);
}

const store = {
    async fetch(request, env) {
        const given = (request.headers.get('Authorization') ?? '').replace(/^Bearer /, '');
        if (!env.STORE_KEY || !(await sameKey(given, env.STORE_KEY))) {
            return Response.json({ error: 'Not allowed' }, { status: 401 });
        }
        if (request.method !== 'POST') return Response.json({ error: 'Not found' }, { status: 404 });
        try {
            const { statements } = await request.json();
            const results = await env.DB.batch(statements.map(([sql, ...values]) => env.DB.prepare(sql).bind(...values)));
            return Response.json({ results: results.map((result) => result.results) });
        } catch (problem) {
            return Response.json({ error: String(problem?.message ?? problem) }, { status: 400 });
        }
    },
};

export default store;
