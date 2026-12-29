// The customer portal (cloudflare/README.md) is open when this is set. Until then the Login button stays hidden.
const portalOpen = process.env.PORTAL_OPEN === '1';
// Cloudflare serves the pages as ready-made files (npm run build:cloudflare).
const forCloudflare = process.env.SITE_HOST === 'cloudflare';

/** @type {import('next').NextConfig} */
const nextConfig = {
    ...(forCloudflare && { output: 'export' }),
    env: {
        NEXT_PUBLIC_PORTAL_OPEN: portalOpen ? '1' : '',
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
