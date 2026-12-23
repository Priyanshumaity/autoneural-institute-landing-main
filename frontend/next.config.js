import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

const DJANGO_INTERNAL_URL = (process.env.DJANGO_INTERNAL_URL || 'http://127.0.0.1:8001').replace(/\/$/, '');

/** @param {string} phase @returns {import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    devIndicators: false,
    productionBrowserSourceMaps: false,
    poweredByHeader: false,
  allowedDevOrigins: [
    '**.run.app',
    '**.google.com',
    '**.googleusercontent.com',
    'localhost',
    '127.0.0.1',
  ],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${DJANGO_INTERNAL_URL}/api/:path*`,
      },
      {
        source: '/media/:path*',
        destination: `${DJANGO_INTERNAL_URL}/media/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-site',
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,
  },
  };
}
