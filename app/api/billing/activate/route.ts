import { NextResponse } from "next/server";

import { passFromCheckout, PRO_COOKIE, proCookieOptions, sealPass } from "@/lib/pro-access";
import { hasStripeCheckout } from "@/lib/stripe";

export const runtime = "nodejs";

// Stripe sends people here after paying. The same link unlocks Pro in another browser.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id") ?? "";
  const thanks = new URL("/pricing/thanks", url.origin);

  if (!hasStripeCheckout() || !sessionId.startsWith("cs_")) {
    return NextResponse.redirect(thanks, 303);
  }

  try {
    const pass = await passFromCheckout(sessionId);
    const response = NextResponse.redirect(thanks, 303);
    if (pass) {
      response.cookies.set(PRO_COOKIE, sealPass(pass), proCookieOptions(url));
    }
    return response;
  } catch (error) {
    console.error("Pro activation failed:", error);
    return NextResponse.redirect(thanks, 303);
  }
}
