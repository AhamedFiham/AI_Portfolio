import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps Next.js from picking up lockfiles in parent folders.
  turbopack: { root: __dirname },
};

export default nextConfig;
