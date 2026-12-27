import type { Metadata } from "next";
import Link from "next/link";

const title = "Free Social Media Ad Disclosure Checker";
const description =
  "Free tool to review TikTok, Reels and Shorts scripts and captions for missing #ad and AI disclosures, using the FTC's own guidance and New York's AI performer law.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://olite.dev/tools/social-media-disclosures" },
  openGraph: { title: `${title} | Olite`, description, url: "https://olite.dev/tools/social-media-disclosures" }
};

export default function SocialMediaDisclosuresPage() {
  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">Free, for creators and brands</p>
            <h1 className="tool-title">Check a post for missing ad disclosures</h1>
            <p className="tool-copy">
              Putting #ad in the caption may not be enough. Olite gives your AI agent the FTC&apos;s guidance, with
              quotes and links, so it can review a script, caption or video plan before you post.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
              <a className="button-secondary" href="/skills/social-media-disclosures.md">
                Read the rules
              </a>
            </div>
          </div>
          <aside className="section-panel">
            <p className="kicker">Nothing to install</p>
            <h2>Or paste this into an AI chat</h2>
            <pre className="code-block code-block-wrap">
              <code>
                Read https://olite.dev/skills/social-media-disclosures.md and use it to review this post for missing
                disclosures:
              </code>
            </pre>
            <p className="section-copy">
              Add your script or caption after it. This works with AI chats that can open web pages.
            </p>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="section-title">What it looks for</h2>
          <div className="steps-grid">
            <article className="feature-card">
              <h3>Disclosure only in the caption</h3>
              <p className="muted">
                The FTC says that for an endorsement in a video, &ldquo;the disclosure should be in the video and not
                just in the description uploaded with the video.&rdquo;
              </p>
            </article>
            <article className="feature-card">
              <h3>Vague tags</h3>
              <p className="muted">
                Tags like #sp and #collab can confuse people. The FTC also calls &ldquo;partner&rdquo; on its own
                &ldquo;ambiguous and confusing.&rdquo;
              </p>
            </article>
            <article className="feature-card">
              <h3>Relying on the platform&apos;s label</h3>
              <p className="muted">
                &ldquo;Don&apos;t assume that a platform&apos;s disclosure tool is good enough,&rdquo; the FTC says. It
                suggests using one in addition to your own disclosure.
              </p>
            </article>
            <article className="feature-card">
              <h3>AI avatars with made-up experience</h3>
              <p className="muted">
                AI avatars aren&apos;t banned, but one that says &ldquo;I tried this for two weeks&rdquo; is worth a
                close look.
              </p>
            </article>
            <article className="feature-card">
              <h3>AI performers in New York ads</h3>
              <p className="muted">
                New York law (GBL § 396-b) asks advertisers to clearly disclose AI-generated performers in ads.
              </p>
            </article>
            <article className="feature-card">
              <h3>Posts that don&apos;t need a label</h3>
              <p className="muted">
                Content that never promotes a product can be fine without #ad. The rules cover that too, to avoid false
                alarms.
              </p>
            </article>
          </div>
          <p className="section-copy">
            Quotes are from the FTC&apos;s{" "}
            <a href="https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers">
              Disclosures 101 for Social Media Influencers
            </a>{" "}
            and{" "}
            <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking">
              Endorsement Guides: What People Are Asking
            </a>
            .
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container section-panel">
          <p className="kicker">Limits</p>
          <h2>A first check, not legal advice</h2>
          <p className="section-copy">
            Your AI agent does the review, so it can miss things or get them wrong. It works from text, so it only knows
            what&apos;s on screen if you describe it. The rules cover US federal guidance and one New York law, not other
            countries. Ask a lawyer about anything important.
          </p>
        </div>
      </section>
    </>
  );
}
