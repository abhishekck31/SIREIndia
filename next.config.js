// The customer portal is on when it has a database (see cloudflare/README.md). Until then the Login button stays hidden.
const portalOpen = Boolean(process.env.PORTAL_STORE_URL);

/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        NEXT_PUBLIC_PORTAL_OPEN: portalOpen ? '1' : '',
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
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
};

module.exports = nextConfig;
