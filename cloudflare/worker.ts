/**
 * SIRE India on Cloudflare. The pages are ready-made files that Cloudflare serves by itself;
 * only /api/portal/ comes here.
 */

import { DurableObject } from "cloudflare:workers";
import { handle } from "./api/handler";

/**
 * Answers the API. A plain Worker may compute for only 10 milliseconds on the free plan, too short
 * for a safe password check or for shrinking a picture. A Durable Object may take 30 seconds.
 * Nothing is kept here: every record is in the database, so any helper can answer any request.
 */
export class PortalHelper extends DurableObject<Cloudflare.Env> {
    fetch(request: Request): Promise<Response> {
        return handle(request);
    }
}

/** So that one person's picture doesn't keep the others waiting. */
const HELPERS = 8;

const worker: ExportedHandler<Cloudflare.Env> = {
    fetch(request, env) {
        if (!new URL(request.url).pathname.startsWith("/api/portal/")) return env.ASSETS.fetch(request);
        const [random] = crypto.getRandomValues(new Uint8Array(1));
        const helper = env.PORTAL.idFromName(`helper-${random % HELPERS}`);
        return env.PORTAL.get(helper, { locationHint: "apac" }).fetch(request);
    },
};

export default worker;
