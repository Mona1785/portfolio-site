import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image-sizes.json";

// Set by `npm run build:pages`. GitHub Pages can only serve plain files, so the
// whole site is written to out/ instead of needing a server.
const forGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(forGitHubPages && {
    output: "export",
    trailingSlash: true,
    basePath: process.env.PAGES_BASE_PATH || undefined,
  }),
  images: {
    // Images are resized ahead of time by scripts/optimize-images.mjs, so the
    // site never uses Vercel's metered Image Optimization.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes,
    imageSizes,
  },
  // GitHub Pages sets its own headers and can't take custom ones.
  ...(!forGitHubPages && {
    async headers() {
      return [
        {
          // File names contain a content hash, so they can be cached forever.
          source: "/optimized/:path*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
