import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // AGENTS.md is written by hand: keep `next dev` from adding its own blocks
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ["motion", "lucide-react"],
  },
};

export default nextConfig;
