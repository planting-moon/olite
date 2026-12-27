import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";

import { openPass, PRO_COOKIE } from "@/lib/pro-access";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false }
};

export default async function ThanksPage() {
  const pass = openPass((await cookies()).get(PRO_COOKIE)?.value);

  return (
    <section className="page-section">
      <div className="container section-panel">
        <p className="kicker">Olite Pro</p>
        <h1 className="section-title">{pass ? "Pro is on in this browser." : "We couldn't confirm your payment yet."}</h1>
        {pass ? (
          <>
            <p className="section-copy">You can now run as many scans as you need, within fair use.</p>
            <div className="hero-actions compact">
              <Link className="button" href="/#scanner">Start scanning</Link>
            </div>
            <p className="section-copy">
              To use Pro in another browser, open{" "}
              <a href={`/api/billing/activate?session_id=${pass.session}`} style={{ textDecoration: "underline" }}>
                your access link
              </a>{" "}
              there. Save it, and share it only with people you&apos;ve bought a seat for.
            </p>
            <p className="section-copy">
              Your receipt will arrive by email from Link, the Stripe company that handles our payments.
            </p>
          </>
        ) : (
          <p className="section-copy">
            If you&apos;ve just paid, go back to the page Stripe sent you to and refresh it. If that doesn&apos;t work,
            write to us and we&apos;ll sort it out.
          </p>
        )}
        <p className="section-copy">
          Need help? Write to{" "}
          <a href="mailto:hello@olite.dev" style={{ textDecoration: "underline" }}>hello@olite.dev</a>.
        </p>
      </div>
    </section>
  );
}
