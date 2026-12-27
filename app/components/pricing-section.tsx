import Link from "next/link";

import { CheckoutButton } from "@/app/components/checkout-button";
import type { CommerceConfig } from "@/lib/commerce";
import { DAILY_SCAN_LIMIT } from "@/lib/scanner-config";

type PricingPlan = {
  name: string;
  label: string;
  price: string;
  note: string;
  features: string[];
  href: string;
  cta: string;
  checkout?: boolean;
  featured?: boolean;
};

function getPricingPlans(commerce: CommerceConfig): PricingPlan[] {
  return [
    {
      name: "Free",
      label: "Live now",
      price: "$0",
      note: `${DAILY_SCAN_LIMIT} hosted scans per day across accessibility and privacy`,
      features: [
        "Fast public-page checks with no setup required",
        "Useful for quick triage before a deeper pass",
        "Best for trying the workflow before downloading the app"
      ],
      href: "/#scanner",
      cta: "Use free scans"
    },
    {
      name: "Pro",
      label: commerce.hasCheckout ? "Available now" : "Planned",
      price: "$20",
      note: commerce.hasCheckout
        ? "Per user, per month. Cancel any time."
        : "Per user, per month, for the local-first desktop workflow",
      // While checkout is on, list only what a subscriber gets today.
      features: commerce.hasCheckout
        ? [
            "Unlimited hosted scans, within fair use",
            "Accessibility and privacy checks on any public page",
            "Add a seat for each person on your team"
          ]
        : [
            "Broader local scans and repeatable workflows",
            "Saved scan history and exportable reports",
            "Add a seat for each person on your team"
          ],
      href: commerce.earlyAccessUrl,
      cta: "Join early access",
      checkout: commerce.hasCheckout,
      featured: true
    }
  ];
}

export function PricingSection({ commerce }: { commerce: CommerceConfig }) {
  // Everything is free until checkout is turned on.
  if (!commerce.hasCheckout) {
    return (
      <section className="page-section" id="pricing">
        <div className="container pricing-section-head">
          <p className="kicker">Pricing</p>
          <h2 className="section-title">Olite is free to use.</h2>
          <p className="section-copy pricing-section-copy">
            The website checks have a small daily limit to keep them running for everyone. The version for coding
            agents runs on your own computer and has no limit.
          </p>
        </div>
      </section>
    );
  }

  const plans = getPricingPlans(commerce);

  return (
    <section className="page-section" id="pricing">
      <div className="container">
        <div className="pricing-section-head">
          <p className="kicker">Pricing</p>
          <h2 className="section-title">Start free. Pay only when the workflow is worth it.</h2>
          <p className="section-copy pricing-section-copy">
            The hosted scanners are the fast way to test fit. The paid path only starts when you need more
            than {DAILY_SCAN_LIMIT} free scans per day{commerce.hasCheckout ? "." : ", broader local scans, or repeatable desktop workflows."}
          </p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`pricing-card${plan.featured ? " featured" : ""}`} key={plan.name}>
              <span className="plan-label">{plan.label}</span>
              <h3>{plan.name}</h3>
              <div className="price-line">
                <strong className="price-value">{plan.price}</strong>
                <span className="price-note">{plan.note}</span>
              </div>
              <ul className="bullet-list">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="hero-actions compact pricing-card-actions">
                {plan.checkout ? (
                  <CheckoutButton className="button" label="Buy Pro" />
                ) : (
                  <Link className={plan.featured ? "button" : "button-secondary"} href={plan.href}>
                    {plan.cta}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}