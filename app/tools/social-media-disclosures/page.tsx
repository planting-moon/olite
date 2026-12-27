import type { Metadata } from "next";
import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { SheetRules } from "@/app/components/sheet-rules";
import { sheets } from "@/mcp/src/sheets";

const rules = sheets.find((sheet) => sheet.id === "SOCIAL_NATIVE_V1")!.rules;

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
              <a className="button-secondary" href="#rules">
                See what it checks
              </a>
            </div>
          </div>
          <AgentPrompt />
        </div>
      </section>

      <section className="page-section" id="rules">
        <div className="container">
          <h2 className="section-title">What Olite looks for in a post</h2>
          <p className="section-copy">
            These are the rules your agent gets from Olite. Give it a script, a caption or a folder of posts, and it
            shows you the line, the reason and the source.
          </p>
          <SheetRules rules={rules} />
          <p className="section-copy">
            We compared the quotes from federal rules, the Federal Register and New York law with their sources on
            December 27, 2026. Quotes from the FTC&apos;s own guides were copied by hand, so open the linked page for
            exact wording.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-grid">
          <div className="section-panel">
            <p className="kicker">Example</p>
            <h2>What a finding looks like</h2>
            <dl className="finding-example">
              <dt>Pattern detected</dt>
              <dd>
                The script recommends the app at 0:12, and <code>#ad</code> appears only in the caption.
              </dd>
              <dt>Why it may matter</dt>
              <dd>People watching without opening the caption may not know it was paid for.</dd>
              <dt>Suggested next step</dt>
              <dd>Add a disclosure on screen and in the audio before 0:12, or review it with your legal counsel.</dd>
            </dl>
          </div>
          <div className="section-panel">
            <p className="kicker">Ready to try it?</p>
            <h2>Check posts before they go out</h2>
            <p className="section-copy">
              Keep your scripts and captions in a folder or a codebase? Connect Olite once, and your agent can review
              them all, along with your apps and websites.
            </p>
            <div className="hero-actions compact">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
            </div>
          </div>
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
