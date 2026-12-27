import Stripe from "stripe";

export function hasStripeCheckout(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim() && process.env.STRIPE_PRICE_ID?.trim());
}

export function getStripe(): Stripe {
  return new Stripe(process.env.STRIPE_SECRET_KEY!.trim());
}

/** past_due: Stripe is still retrying the card, so keep them going. */
export function isActiveSubscription(status: string): boolean {
  return status === "active" || status === "trialing" || status === "past_due";
}

/** Creates a Stripe checkout page for the per-user plan and returns its address. */
export async function createCheckoutUrl(origin: string): Promise<string> {
  const session = await getStripe().checkout.sessions.create({
    mode: "subscription",
    // Stripe is the seller of record: it works out, collects and files sales tax.
    managed_payments: { enabled: true },
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID!.trim(),
        quantity: 1,
        adjustable_quantity: { enabled: true, minimum: 1, maximum: 500 }
      }
    ],
    // Marks it as an Olite sale, in case the Stripe account sells anything else.
    metadata: { app: "olite" },
    success_url: `${origin}/api/billing/activate?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#pricing`
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout address.");
  }

  return session.url;
}
