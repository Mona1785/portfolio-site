import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image-sizes.json";

const nextConfig: NextConfig = {
  images: {
    // Images are resized ahead of time by scripts/optimize-images.mjs, so the
    // site never uses Vercel's metered Image Optimization.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes,
    imageSizes,
  },
  async headers() {
    return [
      {
        // Archived copy of version 1: keep every file out of search results.
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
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
};

export default nextConfig;
