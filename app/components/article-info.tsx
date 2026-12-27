import { JsonLd } from "@/app/components/json-ld";
import { blogPages } from "@/lib/blog-pages";

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** An article's dates, for readers and for search engines. */
export function ArticleInfo({ href }: { href: string }) {
  const page = blogPages.find((entry) => entry.href === href)!;
  const url = `https://olite.dev${href}`;
  const olite = { "@id": "https://olite.dev/#organization" };

  return (
    <div className="container article-dates">
      <JsonLd
        data={{
          "@type": "Article",
          headline: page.title,
          description: page.description,
          datePublished: page.published,
          dateModified: page.updated,
          image: "https://olite.dev/og.png",
          url,
          mainEntityOfPage: url,
          author: olite,
          publisher: olite
        }}
      />
      <p className="muted">
        Published <time dateTime={page.published}>{formatDate(page.published)}</time>
        {page.updated === page.published ? null : (
          <>
            , updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
          </>
        )}
      </p>
    </div>
  );
}
