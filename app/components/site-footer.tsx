import Link from "next/link";

import { blogPages } from "@/lib/blog-pages";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-column">
          <Link className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">
              <span className="brand-mark-outer">O</span>
              <span className="brand-mark-inner" />
            </span>
            <span>Olite</span>
          </Link>
          <p className="muted">
            Free compliance checks for apps, websites and social posts, run by you or your coding agent.
          </p>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Products</h3>
          <div className="footer-link-list">
            <Link className="footer-link" href="/mcp">
              Olite for Coding Agents
            </Link>
            <Link className="footer-link" href="/tools/app-age-signals">
              Free App Age Law Checker
            </Link>
            <Link className="footer-link" href="/tools/google-play-target-audience">
              Free Google Play Target Audience Checker
            </Link>
            <Link className="footer-link" href="/tools/social-media-disclosures">
              Free FTC Social Media Checker
            </Link>
            <Link className="footer-link" href="/tools/accessibility">
              Free Accessibility Scanner
            </Link>
            <Link className="footer-link" href="/tools/cookie-scanner">
              Free Cookie Scanner
            </Link>
            <Link className="footer-link" href="/tools/privacy">
              Free Privacy Policy Checker
            </Link>
            <Link className="footer-link" href="https://github.com/ah8571/olite">
              Open source on GitHub
            </Link>
          </div>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Resources</h3>
          <div className="footer-link-list">
            <Link className="footer-link" href="/blog">
              Blog
            </Link>
            <Link className="footer-link" href="/blog/cookie-audit">
              Cookie Audit Guide
            </Link>
            <Link className="footer-link" href="/what-olite-checks">
              What Olite Checks
            </Link>
            {blogPages.map((page) => (
              <Link className="footer-link" href={page.href} key={page.href}>
                {page.shortTitle}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Support</h3>
          <div className="footer-link-list">
            <Link className="footer-link" href="https://github.com/ah8571/olite#readme">
              Documentation
            </Link>
            <Link className="footer-link" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="footer-link" href="/terms">
              Terms and Conditions
            </Link>
            <Link className="footer-link" href="mailto:hello@olite.dev?subject=Olite%20support">
              hello@olite.dev
            </Link>
            <Link className="footer-link" href="https://github.com/ah8571/olite/issues">
              GitHub issues
            </Link>
          </div>
        </div>
      </div>
      <section aria-labelledby="disclosure" className="footer-disclosure">
        <div className="container">
          <h2 className="footer-disclosure-title" id="disclosure">
            Disclosure
          </h2>
          <p className="muted footer-disclosure-copy">
            Olite is an automated scanning tool. It isn&apos;t a lawyer or a law firm, and nothing here is legal advice.
            It points out patterns that may be worth a look and links to public sources, so you can decide what to
            review. It can miss issues or flag things that are fine, and a result with no findings doesn&apos;t mean you
            meet any law or standard. Using Olite doesn&apos;t create an attorney-client relationship. If you need to
            confirm what a rule means for your situation, speak with a lawyer.
          </p>
          <p className="muted footer-disclosure-copy">
            Website scans read what a public page sends. They can&apos;t see pages behind a sign-in, most content that
            loads with JavaScript, or what cookies do after someone makes a choice.
          </p>
        </div>
      </section>
    </footer>
  );
}