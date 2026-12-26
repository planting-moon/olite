import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false }
};

export default function ThanksPage() {
  return (
    <section className="page-section">
      <div className="container section-panel">
        <p className="kicker">Olite Pro</p>
        <h1 className="section-title">Thank you for subscribing.</h1>
        <p className="section-copy">
          Your receipt will arrive by email from Link, the Stripe company that handles our payments. If you have any
          trouble getting set up, write to <Link className="footer-link" href="mailto:hello@olite.dev">hello@olite.dev</Link>.
        </p>
      </div>
    </section>
  );
}
