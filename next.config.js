// Address of the customer portal API (see backend/README.md), for example
// https://yourname.pythonanywhere.com. While it is empty, the Login button stays hidden.
const portalApiUrl = (process.env.PORTAL_API_URL || '').replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
    env: {
        NEXT_PUBLIC_PORTAL_OPEN: portalApiUrl ? '1' : '',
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
    // The browser only ever talks to this site, so the login cookie stays on this site too.
    async rewrites() {
        return portalApiUrl
            ? [{ source: '/api/portal/:path*', destination: `${portalApiUrl}/api/portal/:path*` }]
            : [];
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
