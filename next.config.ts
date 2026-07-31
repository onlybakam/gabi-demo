import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Omega's native adapter for Next.js 16.2+. It runs during `next build` and
  // writes the deployable output to .omega/.
  adapterPath: "@omega/nextjs-adapter",
};

export default nextConfig;
