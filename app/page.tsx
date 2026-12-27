import type { Metadata } from "next";
import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { HomeScannerSection } from "@/app/components/home-scanner-section";
import { PricingSection } from "@/app/components/pricing-section";
import { getCommerceConfig } from "@/lib/commerce";

export const metadata: Metadata = {
  title: { absolute: "Compliance Scanner AI Agent for Apps and Websites | Olite" },
  description:
    "Olite turns your AI coding agent into a compliance scanner. Free checks for privacy policies, cookies, accessibility, app age verification laws and social media ad disclosures.",
  openGraph: {
    title: "Compliance Scanner AI Agent for Apps and Websites | Olite",
    description:
      "Olite turns your AI coding agent into a compliance scanner. Free checks for privacy policies, cookies, accessibility, app age verification laws and social media ad disclosures.",
    url: "https://olite.dev"
  }
};

// The Buy button depends on the Stripe keys, which exist on the server but not when the site is built.
export const dynamic = "force-dynamic";

export default function HomePage() {
  const commerce = getCommerceConfig();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Open source, local-first verification</p>
            <h1 className="display">Compliance checks your coding agent can run.</h1>
            <p className="lede">
              Connect Olite to the agent you already use, like Claude Code, Codex or Cursor. It checks your code
              and website against accessibility, privacy and app rules, and shows you where to look and why.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/mcp">
                Connect your agent
              </Link>
              <Link className="button-secondary" href="/#scanner">
                Scan a website
              </Link>
              <Link className="button-secondary" href="https://github.com/planting-moon/olite">
                View on GitHub
              </Link>
            </div>
          </div>
          <aside className="section-panel hero-aside-panel">
            <p className="kicker">Why Teams Use It</p>
            <h2>Open source and inspectable from day one.</h2>
            <ul className="bullet-list">
              <li>Free website scans, with nothing to install</li>
              <li>A local version that runs inside your coding agent</li>
              <li>Open source codebase so the rule set and roadmap stay inspectable</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="page-section" id="how-it-works">
        <div className="container">
          <p className="kicker">How it works</p>
          <h2 className="section-title">Your agent does the checking. Olite gives it the rules.</h2>
          <div className="steps-grid">
            <article className="feature-card">
              <p className="kicker">Step 1</p>
              <h3>Connect Olite once</h3>
              <p className="muted">
                Download one file and add it to your agent. It includes every check we&apos;ve built, and it runs on
                your computer.
              </p>
            </article>
            <article className="feature-card">
              <p className="kicker">Step 2</p>
              <h3>Ask for a check</h3>
              <p className="muted">
                Open your project and say &ldquo;Use Olite to check this app.&rdquo; Your agent runs our scans and
                reads your code against our rules.
              </p>
            </article>
            <article className="feature-card">
              <p className="kicker">Step 3</p>
              <h3>Review what it found</h3>
              <p className="muted">
                You get the file or page, the source&apos;s own words with a link, and what wasn&apos;t checked. Then
                you decide what to fix.
              </p>
            </article>
          </div>
          <p className="section-copy">
            Olite never uploads your code. Your agent&apos;s own privacy terms still apply. If you don&apos;t use a
            coding agent, start with the free website scan below.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/mcp">
              Set up Olite
            </Link>
          </div>
          <div className="home-agent-prompt">
            <AgentPrompt />
          </div>
        </div>
      </section>

      <HomeScannerSection />

      <section className="page-section" id="product-shape">
        <div className="container split-grid">
          <div>
            <p className="kicker">What Olite Is For</p>
            <h2 className="section-title">An open source verification layer for websites.</h2>
            <p className="section-copy">
              Olite is built to answer a straightforward question: does this site appear to have the basics in
              place, or are there obvious accessibility and privacy gaps that need attention? The hosted tools
              stay lightweight on purpose, while the version for coding agents runs on your own computer.
            </p>
            <p className="section-copy">
              The open source direction matters because teams can inspect how checks are written, understand the
              product limits, and adapt the workflow without treating the scanner like a black box.
            </p>
          </div>
          <div className="cards-grid">
            <article className="feature-card">
              <p className="kicker">Before Launch</p>
              <h3>Spot visible risks early</h3>
              <p className="muted">Catch obvious issues before a release, redesign, or client handoff.</p>
            </article>
            <article className="feature-card">
              <p className="kicker">For Client Work</p>
              <h3>Use it in reviews and audits</h3>
              <p className="muted">Run a quick page check and start a concrete remediation conversation.</p>
            </article>
            <article className="feature-card">
              <p className="kicker">For Product Teams</p>
              <h3>Focus engineering attention</h3>
              <p className="muted">Translate vague compliance concerns into an actual list of things to inspect.</p>
            </article>
            <article className="feature-card">
              <p className="kicker">Open Source</p>
              <h3>Inspect the rules and evolve them</h3>
              <p className="muted">Keep the scanner auditable and adaptable instead of hiding the rule logic behind a closed product.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-grid">
          <div>
            <p className="kicker">Open Source</p>
            <h2 className="section-title">Not a black-box compliance product.</h2>
            <p className="section-copy">
              Olite is being built in the open so teams can see what the scanner actually checks, where the
              limits are, and how the product is evolving from markup checks into deeper rendered verification.
            </p>
          </div>
          <div className="section-panel">
            <p className="kicker">Why It Matters</p>
            <ul className="bullet-list">
              <li>Inspectable scanner logic and shared issue model</li>
              <li>Clearer disclosure about what is automated today versus later</li>
              <li>Natural path for contributors, agencies, and internal teams to extend the workflow</li>
            </ul>
            <div className="hero-actions compact">
              <Link className="button-secondary" href="https://github.com/ah8571/olite">
                Browse repository
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PricingSection commerce={commerce} />

    </>
  );
}