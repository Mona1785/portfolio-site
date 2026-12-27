import type { MetadataRoute } from "next";
import { PAGE_SEO, SITE_URL } from "@/data/seo";

export const dynamic = "force-static";

// Addresses end in "/" because that is what GitHub Pages serves without a redirect.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(PAGE_SEO)].map((path) => ({
    url: `${SITE_URL}${path}/`,
  }));
}
