import type { MetadataRoute } from "next";

import { blogPages } from "@/lib/blog-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://olite.dev";

  const pages = [
    "",
    "/mcp",
    "/blog",
    "/what-olite-checks",
    "/tools/accessibility",
    "/tools/cookie-scanner",
    "/tools/privacy",
    "/tools/app-age-signals",
    "/tools/google-play-target-audience",
    "/tools/social-media-disclosures",
    "/privacy",
    "/terms"
  ];

  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...blogPages.map((page) => ({ url: `${base}${page.href}`, lastModified: page.updated }))
  ];
}
