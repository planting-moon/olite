import { NextResponse } from "next/server";

import { createCheckoutUrl, hasStripeCheckout } from "@/lib/stripe";

export const runtime = "nodejs";

// POST, so link previews and crawlers don't create checkout pages.
export async function POST(request: Request) {
  if (!hasStripeCheckout()) {
    return NextResponse.json({ error: "Checkout is not available yet." }, { status: 503 });
  }

  try {
    return NextResponse.redirect(await createCheckoutUrl(new URL(request.url).origin), 303);
  } catch (error) {
    console.error("Stripe checkout failed:", error);
    return NextResponse.json({ error: "Checkout could not be started. Please try again." }, { status: 502 });
  }
}
