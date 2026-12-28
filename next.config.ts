import type { NextConfig } from "next";

// Sends people home if they open a video file by its own address or embed it on
// another site. Players on our own pages are not affected.
const blockVideoFile = (key: string, value: string) => ({
  source: "/media/:file(.+\\.mp4)",
  has: [{ type: "header" as const, key, value }],
  destination: "/",
  permanent: false,
});

const nextConfig: NextConfig = {
  // Keeps Next.js from picking up lockfiles in parent folders.
  turbopack: { root: __dirname },
  async redirects() {
    return [
      blockVideoFile("sec-fetch-dest", "(?:document|iframe|embed|object)"),
      blockVideoFile("sec-fetch-site", "cross-site"),
    ];
  },
};

export default nextConfig;
