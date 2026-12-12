import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/admin/:path*",
        destination: "https://krevo.io/admin/:path*",
        permanent: false,
      },
      {
        source: "/privacy",
        destination: "https://krevo.io/privacy",
        permanent: false,
      },
      { source: "/new", destination: "https://krevo.io", permanent: false },
      {
        source: "/services",
        destination: "https://krevo.io/#services",
        permanent: false,
      },
      {
        source: "/pricing",
        destination: "https://krevo.io/#pricing",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co",
        pathname: "/image/**",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      { protocol: "https", hostname: "api.dicebear.com" },
    ],
  },

  experimental: {
    inlineCss: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
