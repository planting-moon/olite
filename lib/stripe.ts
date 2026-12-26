import Stripe from "stripe";

export function hasStripeCheckout(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim() && process.env.STRIPE_PRICE_ID?.trim());
}

/** Creates a Stripe checkout page for the per-user plan and returns its address. */
export async function createCheckoutUrl(origin: string): Promise<string> {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!.trim());
  const session = await stripe.checkout.sessions.create({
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
    success_url: `${origin}/pricing/thanks`,
    cancel_url: `${origin}/#pricing`
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout address.");
  }

  return session.url;
}
