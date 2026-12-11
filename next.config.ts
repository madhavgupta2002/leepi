import type { NextConfig } from "next";

// Pages of the original Telugu-only app; they now live under /te/….
const LEGACY_TELUGU_PATHS = ["/alphabet", "/alphabet/quiz", "/words", "/words/quiz", "/sentences", "/sentences/quiz", "/progress"];

const nextConfig: NextConfig = {
  // Pin the workspace root so Next.js does not pick up an unrelated lockfile
  // higher up the directory tree.
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        // Corpus assets written by scripts/build-public-data.ts; each file name
        // carries a content hash, so they can be cached forever.
        source: "/data/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return LEGACY_TELUGU_PATHS.map((source) => ({
      source,
      destination: `/te${source}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
