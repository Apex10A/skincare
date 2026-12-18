import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Off on purpose: it asks coding agents to send feedback about this project to Next.js.
  experimental: { agentFeedback: false },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
