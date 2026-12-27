import type { Metadata } from "next";
import Link from "next/link";

import { HomeScannerSection } from "@/app/components/home-scanner-section";
import { PricingSection } from "@/app/components/pricing-section";
import { getCommerceConfig } from "@/lib/commerce";

export const metadata: Metadata = {
  title: "Accessibility and Privacy Website Scanner",
  description:
    "Run free accessibility and privacy checks for public webpages to catch visible WCAG, policy, cookie, and tracking issues before deeper review.",
  openGraph: {
    title: "Accessibility and Privacy Website Scanner | Olite",
    description:
      "Run free accessibility and privacy checks for public webpages to catch visible issues before moving into a deeper review.",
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
            <h1 className="display">Verification scans for accessibility and privacy.</h1>
            <p className="lede">
              Olite is an open source scanner for teams that want a practical first pass on whether public
              pages appear to implement core accessibility and privacy signals correctly. Start with a free
              scan, inspect the findings, and then move into deeper local verification when needed.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#scanner">
                Try homepage scanner
              </Link>
              <Link className="button-secondary" href="/tools/cookie-scanner">
                Open cookie scanner
              </Link>
              <Link className="button-secondary" href="/tools/app-age-signals">
                Check a mobile app
              </Link>
              <Link className="button-secondary" href="https://github.com/ah8571/olite">
                View on GitHub
              </Link>
            </div>
          </div>
          <aside className="section-panel hero-aside-panel">
            <p className="kicker">Why Teams Use It</p>
            <h2>Open source and inspectable from day one.</h2>
            <ul className="bullet-list">
              <li>Free hosted scans for a quick first pass</li>
              <li>A local version that runs inside your coding agent</li>
              <li>Open source codebase so the rule set and roadmap stay inspectable</li>
            </ul>
          </aside>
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

      <section className="page-section" id="download">
        <div className="container split-grid">
          <div>
            <p className="kicker">For developers</p>
            <h2 className="section-title">Use Olite inside your coding agent.</h2>
            <p className="section-copy">
              Download one file and connect it to Claude Code, Codex, Cursor, VS Code or another agent that
              supports MCP. It runs on your computer, so Olite never uploads your code.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/tools/app-age-signals">
                Set up Olite
              </Link>
            </div>
          </div>
          <div className="section-panel">
            <p className="kicker">What it can do</p>
            <h2>Checks your agent can run</h2>
            <ul className="bullet-list">
              <li>Review an iOS or Android app for California&apos;s new age signal law</li>
              <li>Scan several pages of a website, including one running on your computer</li>
              <li>Look up social media disclosure rules, with quotes and sources</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}