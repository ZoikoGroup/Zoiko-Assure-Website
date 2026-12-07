import type { NextConfig } from "next";

// The redirects that used to live here are now handled by the web server
// (Caddy), because static export does not support Next.js redirects().
// cacheComponents and partialPrefetching were removed: they rely on a
// Next.js server, which a static export does not have.

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
