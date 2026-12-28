import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
        ],
      },
    ]
  },
  turbopack: {
    resolveAlias: {
      // anki-apkg-export solo pide esto en su rama de navegador, que en el servidor (Node)
      // nunca corre — pero Turbopack igual intenta resolverlo al armar el bundle. Ver lib/empty-module.js.
      "script-loader!sql.js": "./lib/empty-module.js",
    },
  },
};

export default nextConfig;
