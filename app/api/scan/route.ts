import { NextResponse, type NextRequest } from "next/server";

import { openPass, PRO_COOKIE, proCookieOptions, refreshPass, sealPass, type ProPass } from "@/lib/pro-access";
import { checkPrivacyPolicy } from "@/lib/privacy-policy";
import { runBasicScan, runHomepageScan } from "@/lib/scanner";
import type { PrivacyRegion } from "@/lib/scan/types";
import type { ToolType } from "@/lib/scanner-config";
import { DAILY_SCAN_LIMIT } from "@/lib/scanner-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RequestBody = {
  mode?: "integrated" | "policy";
  tool?: ToolType;
  url?: string;
  privacyRegion?: PrivacyRegion;
};

type RateLimitEntry = {
  day: string;
  count: number;
};

// Far above normal use. Stops one subscription from being used to scan in bulk.
const PRO_DAILY_SCAN_LIMIT = 500;

type RateLimit = { allowed: boolean; limit: number; remaining: number };

const rateLimitStore = getRateLimitStore();

function isTool(value: string): value is ToolType {
  return value === "accessibility" || value === "cookie" || value === "privacy";
}

function isPrivacyRegion(value: string): value is PrivacyRegion {
  return value === "us" || value === "eu";
}

function getRateLimitStore(): Map<string, RateLimitEntry> {
  const globalStore = globalThis as typeof globalThis & {
    __oliteDailyRateLimitStore?: Map<string, RateLimitEntry>;
  };

  if (!globalStore.__oliteDailyRateLimitStore) {
    globalStore.__oliteDailyRateLimitStore = new Map<string, RateLimitEntry>();
  }

  return globalStore.__oliteDailyRateLimitStore;
}

function getCurrentDayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getClientIdentifier(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const connectingIp = request.headers.get("cf-connecting-ip");
  const userAgent = request.headers.get("user-agent") ?? "unknown-agent";
  // Cloudflare sets cf-connecting-ip itself; visitors can fake the other two.
  const ip = connectingIp || realIp || forwardedFor?.split(",")[0]?.trim() || "unknown-ip";

  return `${ip}:${userAgent}`;
}

function buildRateLimitHeaders({ limit, remaining }: RateLimit): HeadersInit {
  return {
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(Math.max(0, remaining)),
    "X-RateLimit-Reset": getCurrentDayKey()
  };
}

function enforceDailyLimit(clientIdentifier: string, limit: number): RateLimit {
  const currentDay = getCurrentDayKey();

  for (const [key, value] of rateLimitStore.entries()) {
    if (value.day !== currentDay) {
      rateLimitStore.delete(key);
    }
  }

  const count = rateLimitStore.get(clientIdentifier)?.count ?? 0;

  if (count >= limit) {
    return { allowed: false, limit, remaining: 0 };
  }

  rateLimitStore.set(clientIdentifier, { day: currentDay, count: count + 1 });
  return { allowed: true, limit, remaining: limit - count - 1 };
}

export async function POST(request: NextRequest) {
  const savedPass = openPass(request.cookies.get(PRO_COOKIE)?.value);
  const pass = savedPass ? await refreshPass(savedPass) : null;
  const response = await handleScan(request, pass);

  if (savedPass && !pass) {
    response.cookies.delete(PRO_COOKIE);
  } else if (pass && pass !== savedPass) {
    response.cookies.set(PRO_COOKIE, sealPass(pass), proCookieOptions(request.nextUrl));
  }

  return response;
}

async function handleScan(request: NextRequest, pass: ProPass | null): Promise<NextResponse> {
  try {
    const rateLimit = pass
      ? enforceDailyLimit(pass.subscription, PRO_DAILY_SCAN_LIMIT)
      : enforceDailyLimit(getClientIdentifier(request), DAILY_SCAN_LIMIT);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: "Free checks used for today. Try again tomorrow."
        },
        {
          status: 429,
          headers: buildRateLimitHeaders(rateLimit)
        }
      );
    }

    const body = (await request.json()) as RequestBody;

    if (!body.url) {
      return NextResponse.json(
        { error: "A valid URL is required." },
        { status: 400, headers: buildRateLimitHeaders(rateLimit) }
      );
    }

    const privacyRegion = isPrivacyRegion(body.privacyRegion ?? "") ? body.privacyRegion : undefined;

    if (body.mode === "policy") {
      const result = await checkPrivacyPolicy(body.url, privacyRegion);
      return NextResponse.json(result, { headers: buildRateLimitHeaders(rateLimit) });
    }

    if (body.mode === "integrated") {
      const result = await runHomepageScan(body.url, privacyRegion);
      return NextResponse.json(result, { headers: buildRateLimitHeaders(rateLimit) });
    }

    if (!body.tool || !isTool(body.tool)) {
      return NextResponse.json(
        { error: "A valid tool and URL are required." },
        { status: 400, headers: buildRateLimitHeaders(rateLimit) }
      );
    }

    const result = await runBasicScan(body.tool, body.url, privacyRegion);
    return NextResponse.json(result, { headers: buildRateLimitHeaders(rateLimit) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The scan could not be completed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}