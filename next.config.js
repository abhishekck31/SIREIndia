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
    // On Cloudflare, cloudflare/_redirects and cloudflare/_headers do the same.
    ...(!forCloudflare && {
        // The plan pages now live as sections on the homepage.
        async redirects() {
            return [
                { source: '/investment-plans', destination: '/#investment-plans', permanent: false },
                { source: '/card-scheme', destination: '/#card-scheme', permanent: false },
            ];
        },
        // Other sites may not show the portal's pages inside their own.
        async headers() {
            return ['/login', '/create-account', '/change-password', '/dashboard/:path*', '/admin/:path*'].map((source) => ({
                source,
                headers: [
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Referrer-Policy', value: 'same-origin' },
                ],
            }));
        },
    }),
};

module.exports = nextConfig;
