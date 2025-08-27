/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['fitglide.in'],
  },

  // Disable barrel optimization to fix import issues
  experimental: {
    optimizePackageImports: []
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
