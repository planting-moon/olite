import type { MetadataRoute } from "next";

import { blogPages } from "@/lib/blog-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://olite.dev";

  return [
    "",
    "/mcp",
    "/blog",
    "/what-olite-checks",
    "/tools/accessibility",
    "/tools/cookie-scanner",
    "/tools/privacy",
    "/tools/app-age-signals",
    "/tools/social-media-disclosures",
    ...blogPages.map((page) => page.href)
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8
  }));
}