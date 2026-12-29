/** Lets plain Node load the files that ask Cloudflare for its settings. There, every setting is the usual one. */
import { registerHooks } from "node:module";

registerHooks({
    resolve: (name, context, next) =>
        name === "cloudflare:workers" ? { url: new URL("no-settings.mjs", import.meta.url).href, shortCircuit: true } : next(name, context),
});
