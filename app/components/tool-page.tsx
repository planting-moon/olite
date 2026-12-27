import Link from "next/link";

import { PolicyCheckForm } from "@/components/policy-check-form";
import { ScannerForm } from "@/components/scanner-form";
import { DAILY_SCAN_LIMIT, toolConfig, toolOrder, type ToolType } from "@/lib/scanner-config";

const toolPageSections: Record<
  ToolType,
  {
    scopeTitle: string;
    scopeCopy: string;
    scopePoints: string[];
    nextStepTitle: string;
    nextStepCopy: string;
  }
> = {
  accessibility: {
    scopeTitle: "Fast signals for visible WCAG issues",
    scopeCopy:
      "This hosted scanner focuses on what can be detected quickly from a single public page: document language, image alt coverage, basic form labeling, accessible names, and similar machine-detectable issues.",
    scopePoints: [
      `${DAILY_SCAN_LIMIT} free hosted scans per day`,
      "Single public URL scan each time",
      "Useful before launch, proposal reviews, or remediation triage",
      "No keyboard-flow, screen-reader, or contrast auditing in this hosted pass"
    ],
    nextStepTitle: "How to use the result",
    nextStepCopy:
      "If the scanner flags issues, use the output to identify the template, component, or form pattern behind them. To scan more pages, or more often, run Olite inside your coding agent."
  },
  cookie: {
    scopeTitle: "Plain-English cookie checks from the outside",
    scopeCopy:
      "This hosted cookie scan checks what a visitor can see from the outside: the cookie policy path, the banner wording, whether reject and settings are easy to spot, and whether known tracker tags are present on the page.",
    scopePoints: [
      `${DAILY_SCAN_LIMIT} free hosted scans per day`,
      "Focused on visible cookie-policy and banner checks",
      "Useful for quick pre-launch cookie reviews and prospect audits",
      "Does not prove whether the site waits for your choice before tracking"
    ],
    nextStepTitle: "What this can and cannot confirm",
    nextStepCopy:
      "Use this page for an honest first pass. If you need proof about whether tracking starts before consent, whether reject sticks after reload, or whether a consent platform behaves properly after clicks, test that by hand in your browser. This scan does not cover it."
  },
  privacy: {
    scopeTitle: "What the policy says, and what visitors can see",
    scopeCopy:
      "The policy checker reads your privacy policy and looks for up to 15 topics, like how long data is kept and how to delete it. The page check looks for policy links, cookie controls, tracking tags and email forms.",
    scopePoints: [
      `${DAILY_SCAN_LIMIT} free hosted scans per day`,
      "Focused on public GDPR-facing website signals",
      "Useful for quick prospect reviews and pre-launch checks",
      "Does not inspect consent platform logic, data storage, or back-office practices"
    ],
    nextStepTitle: "How to use the result",
    nextStepCopy:
      "Use the findings to review your cookie messaging, privacy-link visibility, and tracking setup. To scan more pages, or more often, run Olite inside your coding agent."
  }
};

export function ToolPage({ tool }: { tool: ToolType }) {
  const config = toolConfig[tool];
  const section = toolPageSections[tool];

  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">{config.eyebrow}</p>
            <h1 className="tool-title">{config.title}</h1>
            <p className="tool-copy">{config.description}</p>
            <div className="badge-row">
              {config.sampleChecks.map((item) => (
                <span className="badge" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <aside className="section-panel">
            <p className="kicker">Best For</p>
            <h2>{section.scopeTitle}</h2>
            <ul className="bullet-list">
              {config.bestFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      {tool === "privacy" ? (
        <section className="page-section">
          <div className="container">
            <PolicyCheckForm />
          </div>
        </section>
      ) : null}
      <section className="page-section">
        <div className="container">
          {tool === "privacy" ? <h2 className="section-title">Check the rest of the page</h2> : null}
          <ScannerForm tool={tool} />
        </div>
      </section>
      <section className="page-section">
        <div className="container split-grid">
          <div className="section-panel">
            <p className="kicker">Scope</p>
            <h2>{section.scopeTitle}</h2>
            <p className="section-copy">{section.scopeCopy}</p>
            <ul className="bullet-list">
              {section.scopePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="section-panel">
            <p className="kicker">Next Step</p>
            <h2>{section.nextStepTitle}</h2>
            <p className="section-copy">{section.nextStepCopy}</p>
            <ul className="bullet-list">
              {config.resultGuidance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="page-section">
        <div className="container section-panel">
          <p className="kicker">Other Free Tools</p>
          <h2>More free checks</h2>
          <p className="section-copy">
            Olite is leading with free public-page checks so the product stays concrete: accessibility,
            cookie, and privacy standards. The website tools are
            capped at {DAILY_SCAN_LIMIT} free scans per day. The version for coding agents has no limit.
          </p>
          <div className="tool-link-row">
            <ul className="mini-list">
              <li>
                <Link href="/tools/app-age-signals">Free Age Verification Law Checker for Mobile Apps</Link>
              </li>
              <li>
                <Link href="/tools/social-media-disclosures">Free Social Media Ad Disclosure Checker</Link>
              </li>
              {toolOrder
                .filter((value) => value !== tool)
                .map((value) => (
                  <li key={value}>
                    <Link href={`/tools/${toolConfig[value].slug}`}>{toolConfig[value].title}</Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}