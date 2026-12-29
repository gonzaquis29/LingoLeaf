import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Las portadas pueden pesar hasta 2 MB; el límite por defecto de Next (1 MB) rompía la página.
  experimental: { serverActions: { bodySizeLimit: '3mb' } },
  async headers() {
    const forever = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
    return [
      // En Cloudflare lo mismo lo dice public/_headers.
      { source: '/photos/:path*', headers: forever },
      { source: '/audio/:path*', headers: forever },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
        ],
      },
    ]
  },
};

export default nextConfig;
