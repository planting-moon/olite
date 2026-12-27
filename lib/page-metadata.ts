import type { Metadata } from "next";

type PageInfo = {
  /** Starts with a slash. Use "/" for the homepage. */
  path: string;
  title: string;
  description: string;
  /** Uses the title as written, without adding "| Olite". */
  absoluteTitle?: boolean;
  article?: { published: string; updated: string };
};

/** One place for titles, canonical links and social tags, so no page is missing any. */
export function pageMetadata({ path, title, description, absoluteTitle, article }: PageInfo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | Olite`;
  const url = path === "/" ? "https://olite.dev" : `https://olite.dev${path}`;
  const shared = {
    title: fullTitle,
    description,
    url,
    siteName: "Olite",
    images: [{ url: "https://olite.dev/og.png", width: 1200, height: 630, alt: "Olite: compliance checks your coding agent can run" }]
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: article
      ? { ...shared, type: "article", publishedTime: article.published, modifiedTime: article.updated }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image" }
  };
}
