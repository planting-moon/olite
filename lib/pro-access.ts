import { createHmac, timingSafeEqual } from "node:crypto";

import { getStripe, isActiveSubscription } from "./stripe";

export const PRO_COOKIE = "olite_pro";

export function proCookieOptions(url: URL) {
  return {
    httpOnly: true,
    secure: url.protocol === "https:",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 365
  };
}

const RECHECK_MS = 24 * 60 * 60 * 1000;

/** Kept in a signed cookie, so there are no accounts or customer database. */
export type ProPass = {
  subscription: string;
  /** The checkout that paid for it, used for the link that unlocks another browser. */
  session: string;
  checkedAt: number;
};

// Changing the Stripe key signs everyone out. Their access link lets them back in.
function sign(data: string): string {
  return createHmac("sha256", `olite-pro:${process.env.STRIPE_SECRET_KEY?.trim()}`).update(data).digest("base64url");
}

export function sealPass(pass: ProPass): string {
  const data = Buffer.from(JSON.stringify(pass)).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function openPass(cookie: string | undefined): ProPass | null {
  if (!cookie || !process.env.STRIPE_SECRET_KEY?.trim()) return null;
  const [data, signature = ""] = cookie.split(".");
  const expected = Buffer.from(sign(data));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  return JSON.parse(Buffer.from(data, "base64url").toString()) as ProPass;
}

/** The pass from a finished Olite checkout, or null if it isn't one or is no longer paid for. */
export async function passFromCheckout(sessionId: string): Promise<ProPass | null> {
  const session = await getStripe().checkout.sessions.retrieve(sessionId, { expand: ["subscription"] });
  const subscription = session.subscription;
  if (session.metadata?.app !== "olite" || session.status !== "complete") return null;
  if (!subscription || typeof subscription === "string" || !isActiveSubscription(subscription.status)) return null;
  return { subscription: subscription.id, session: session.id, checkedAt: Date.now() };
}

/** Asks Stripe once a day whether the subscription is still paid for. Null means it has ended. */
export async function refreshPass(pass: ProPass): Promise<ProPass | null> {
  if (Date.now() - pass.checkedAt < RECHECK_MS) return pass;
  try {
    const subscription = await getStripe().subscriptions.retrieve(pass.subscription);
    return isActiveSubscription(subscription.status) ? { ...pass, checkedAt: Date.now() } : null;
  } catch (error) {
    // Don't lock out a paying customer because Stripe couldn't be reached.
    console.error("Subscription check failed:", error);
    return pass;
  }
}
