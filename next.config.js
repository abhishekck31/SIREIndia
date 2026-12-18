/** @type {import('next').NextConfig} */
const nextConfig = {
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
};

module.exports = nextConfig;
