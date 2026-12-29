// Cloudflare serves the pages as ready-made files (npm run build:cloudflare).
const forCloudflare = process.env.SITE_HOST === 'cloudflare';

/**
 * The plans that customers can ask for online (cloudflare/README.md). With none, the Login button stays hidden.
 * The portal's records are only on Cloudflare, so a copy of the site anywhere else never shows it.
 */
function findOpenPlans() {
    if (process.env.ALL_PLANS_OPEN === '1') return ['card', 'income'];
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- this file is CommonJS
    return forCloudflare ? require('./lib/portal/open-plans.json') : [];
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    ...(forCloudflare && { output: 'export' }),
    env: {
        NEXT_PUBLIC_OPEN_PLANS: findOpenPlans().join(','),
    },
    images: {
        unoptimized: forCloudflare,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
    // On Cloudflare, cloudflare/_redirects sends the old plan pages on.
    ...(!forCloudflare && {
        async redirects() {
            const portal = ['/login', '/create-account', '/change-password', '/dashboard/:path*', '/admin/:path*'];
            return [
                // The plan pages now live as sections on the homepage.
                { source: '/investment-plans', destination: '/#investment-plans', permanent: false },
                { source: '/card-scheme', destination: '/#card-scheme', permanent: false },
                // The portal's records are only on Cloudflare, so its pages can't work anywhere else.
                ...portal.map((source) => ({ source, destination: '/', permanent: false })),
            ];
        },
    }),
};

module.exports = nextConfig;
