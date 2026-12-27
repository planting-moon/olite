import type { Metadata } from "next";
import Link from "next/link";

const title = "Free Age Verification Law Checker for Mobile Apps";
const description =
  "Free tool for iOS and Android developers. Find where your app asks for a person's age range, and what to review for California's Digital Age Assurance Act (AB 1043).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://olite.dev/tools/app-age-signals" },
  openGraph: { title: `${title} | Olite`, description, url: "https://olite.dev/tools/app-age-signals" }
};

export default function AppAgeSignalsPage() {
  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">Free, for iOS and Android apps</p>
            <h1 className="tool-title">Check your app for California&apos;s age signal law</h1>
            <p className="tool-copy">
              California&apos;s Digital Age Assurance Act (AB 1043), often called the app age
              verification law, starts on January 1, 2027. It asks app developers to
              request a person&apos;s age range from Apple or Google. Olite helps your coding agent find where your
              app does that, and what to review.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
              <a className="button-secondary" href="/skills/mobile-app-age-signals.md">
                Read the rules
              </a>
            </div>
          </div>
          <aside className="section-panel">
            <p className="kicker">What it looks for</p>
            <h2>Five things to review</h2>
            <ul className="bullet-list">
              <li>Whether the app asks for an age range at launch</li>
              <li>Who gets asked, and who is missed</li>
              <li>Analytics, ads or crash reports that start before the answer</li>
              <li>The age answer being sent somewhere it shouldn&apos;t go</li>
              <li>Whether your privacy policy matches what the code does</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container section-panel">
          <p className="kicker">How to run it</p>
          <h2>This check comes with Olite for coding agents</h2>
          <ol className="bullet-list">
            <li>
              <Link href="/mcp">Connect Olite to your agent</Link>. It&apos;s one free download, and it includes all
              of our other checks too.
            </li>
            <li>Open your app&apos;s project and ask: &ldquo;Use Olite to check this app for age signal issues.&rdquo;</li>
            <li>Your agent lists what it found, with file names, line numbers and sources.</li>
          </ol>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-grid">
          <div className="section-panel">
            <p className="kicker">Your code</p>
            <h2>Olite never uploads it</h2>
            <p className="section-copy">
              The check runs on your computer and only reads files. Your agent sees the results and any files it
              opens, so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
          </div>
          <div className="section-panel">
            <p className="kicker">Limits</p>
            <h2>A first check, not legal advice</h2>
            <p className="section-copy">
              Olite points to patterns and quotes its sources. It can miss things, and a result with no findings
              doesn&apos;t mean your app meets the law. The rules are a draft that a lawyer hasn&apos;t reviewed. It
              doesn&apos;t cover other states&apos; age laws, your store forms, or where your app is sold.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
