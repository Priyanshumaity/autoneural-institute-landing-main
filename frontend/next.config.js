const DJANGO_INTERNAL_URL = (process.env.DJANGO_INTERNAL_URL || 'http://127.0.0.1:8001').replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  allowedDevOrigins: [
    '**.run.app',
    '**.google.com',
    '**.googleusercontent.com',
    'ais-dev-aqs3arjakziklnsh7qrmg6-911735599654.asia-northeast1.run.app',
    'ais-pre-aqs3arjakziklnsh7qrmg6-911735599654.asia-northeast1.run.app',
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

export default nextConfig;
