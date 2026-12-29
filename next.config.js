/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Built for Vercel (not a static export): the contact form and "Ask the network" are API routes.
  // A verification build can write somewhere other than .next while `next dev` runs.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  outputFileTracingRoot: __dirname,
  // Old URLs that moved.
  async redirects() {
    return [
      { source: '/projects/used-car-showroom-software', destination: '/projects/dealerstaq', permanent: true },
      { source: '/projects/chicken-centre-erp-pos', destination: '/projects', permanent: true },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

module.exports = nextConfig
