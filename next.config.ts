// Next.js config: build and dev-server options for the whole app
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true, // data is dynamic by default; cache with the "use cache" directive
  partialPrefetching: true, // links prefetch each route's static shell, not the full page
  // AGENTS.md: next dev may add its docs block, but not the upgrade-reminder block
  experimental: {
    agentUpgrade: false, // upgrades stay the owner's call, not an agent's
  },
  // Turbopack: run every CSS file through Tailwind's loader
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
