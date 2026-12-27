import type { Metadata } from "next";
import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { PageToc } from "@/app/components/page-toc";
import { SheetRules, ruleToc } from "@/app/components/sheet-rules";
import { sheets } from "@/mcp/src/sheets";

const rules = sheets.find((sheet) => sheet.id === "SOCIAL_NATIVE_V1")!.rules;

const title = "Free Social Media Ad Disclosure Checker";
const description =
  "Free tool to review TikTok, Reels and Shorts scripts and captions for missing #ad and AI disclosures, using FTC guidance and AI ad laws in New York, California and Pennsylvania.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://olite.dev/tools/social-media-disclosures" },
  openGraph: { title: `${title} | Olite`, description, url: "https://olite.dev/tools/social-media-disclosures" }
};

const aiRules = [
  {
    where: "FTC, all states",
    href: "#ftc-ai-testimonial-truth",
    covers: "Made-up experience, people passed off as real customers, and undisclosed paid relationships",
    asks: "We found no FTC rule that every AI influencer must be labeled as AI",
    starts: "In effect"
  },
  {
    where: "New York",
    href: "#ny-gbl-396b-synthetic-performer",
    covers: "AI-generated people in visual ads. Audio-only ads are left out",
    asks: "A conspicuous disclosure in the ad",
    starts: "June 9, 2026"
  },
  {
    where: "California",
    href: "#ca-sb1050-synthetic-performer",
    covers: "Realistic AI people and voices that are prominent in an ad, including voiceovers",
    asks: "A clear disclosure, close to the wording in the law",
    starts: "January 1, 2027"
  },
  {
    where: "Pennsylvania",
    href: "#pa-act99-synthetic-content",
    covers: "AI images, video or audio that give a false impression of the product",
    asks: "A disclosure when the AI content first appears",
    starts: "December 21, 2026"
  }
];

const contents = [
  { id: "ai-influencers", label: "Do AI influencers have to say they're AI?" },
  { id: "rules", label: "What Olite looks for in a post", children: ruleToc(rules) },
  { id: "example", label: "What a finding looks like" },
  { id: "limits", label: "Limits" }
];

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

      <div className="container doc-layout">
        <PageToc items={contents} />
        <div className="doc-content">
          <section id="ai-influencers">
            <h2>Do AI influencers have to say they&apos;re AI?</h2>
            <p>
              It depends on where the ad is shown and what the AI person says. The FTC looks at whether viewers are
              misled. New York, California and Pennsylvania now have their own laws about AI in ads.
            </p>
            <div className="table-scroll" role="region" aria-label="AI ad rules compared" tabIndex={0}>
              <table className="rule-table">
                <thead>
                  <tr>
                    <th scope="col">Where</th>
                    <th scope="col">What it covers</th>
                    <th scope="col">What it asks for</th>
                    <th scope="col">Starts</th>
                  </tr>
                </thead>
                <tbody>
                  {aiRules.map((rule) => (
                    <tr key={rule.where}>
                      <th scope="row">
                        <a href={rule.href}>{rule.where}</a>
                      </th>
                      <td>{rule.covers}</td>
                      <td>{rule.asks}</td>
                      <td>{rule.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              This is a summary, and each law has exceptions. Follow a link for the law&apos;s own words. Other states may
              have rules we haven&apos;t added yet.
            </p>
          </section>

          <section id="rules">
            <h2>What Olite looks for in a post</h2>
            <p>
              These are the rules your agent gets from Olite. Give it a script, a caption or a folder of posts, and it
              shows you the line, the reason and the source.
            </p>
            <SheetRules rules={rules} />
            <p>
              We compared the quotes from federal rules, the FTC Policy Statement, New York law and California law with
              published copies of their text on December 27, 2026. Quotes from the FTC&apos;s own guides were copied by
              hand, and Pennsylvania&apos;s come from law firm summaries, so open the linked page for exact wording.
            </p>
          </section>

          <section id="example">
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
            <p>
              Keep your scripts and captions in a folder or a codebase? Connect Olite once, and your agent can review
              them all, along with your apps and websites.
            </p>
            <div className="hero-actions compact">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
            </div>
          </section>

          <section id="limits">
            <h2>Limits</h2>
            <p>
              Your AI agent does the review, so it can miss things or get them wrong. It works from text, so it only knows
              what&apos;s on screen if you describe it. The rules cover US federal guidance and AI ad laws in New York, California and Pennsylvania, not other states or countries. Ask a lawyer about anything important.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
