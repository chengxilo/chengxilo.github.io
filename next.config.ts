import type { NextConfig } from "next";

// GitHub Pages serves a project repo under /<repo>; the deploy workflow passes that
// prefix in NEXT_PUBLIC_BASE_PATH. It is empty for a <user>.github.io repo and local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
    output: 'export',
    trailingSlash: true,
    basePath,
    images: { unoptimized: true },
    turbopack: {
        rules: {
            '*.svg': {
                loaders: ['@svgr/webpack'],
                as: '*.js',
            },
        },
    },
};

export default nextConfig;
