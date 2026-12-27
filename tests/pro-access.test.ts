import { beforeEach, describe, expect, it, vi } from "vitest";

const retrieveSession = vi.fn();
const retrieveSubscription = vi.fn();
vi.mock("stripe", () => ({
  default: class {
    checkout = { sessions: { retrieve: retrieveSession } };
    subscriptions = { retrieve: retrieveSubscription };
  }
}));

import { openPass, passFromCheckout, refreshPass, sealPass } from "../lib/pro-access";

const DAY = 24 * 60 * 60 * 1000;
const pass = { subscription: "sub_1", session: "cs_1", checkedAt: 0 };
const paid = { id: "cs_1", status: "complete", metadata: { app: "olite" }, subscription: { id: "sub_1", status: "active" } };

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  process.env.STRIPE_SECRET_KEY = "sk_test_one";
});

describe("pro pass cookie", () => {
  it("opens a cookie it sealed", () => expect(openPass(sealPass(pass))).toEqual(pass));

  it("rejects missing, edited and foreign cookies", () => {
    const [data, signature] = sealPass(pass).split(".");
    const edited = Buffer.from(JSON.stringify({ ...pass, subscription: "sub_2" })).toString("base64url");
    for (const cookie of [undefined, "", "junk", data, `${data}.`, `${edited}.${signature}`]) expect(openPass(cookie)).toBeNull();
    process.env.STRIPE_SECRET_KEY = "sk_test_two";
    expect(openPass(`${data}.${signature}`)).toBeNull();
    process.env.STRIPE_SECRET_KEY = "";
    expect(openPass(sealPass(pass))).toBeNull();
  });
});

describe("passFromCheckout", () => {
  it("gives a pass for a paid Olite checkout", async () => {
    retrieveSession.mockResolvedValue(paid);
    expect(await passFromCheckout("cs_1")).toMatchObject({ subscription: "sub_1", session: "cs_1" });
  });

  it.each([
    ["unfinished", { ...paid, status: "open" }],
    ["another product", { ...paid, metadata: {} }],
    ["cancelled", { ...paid, subscription: { id: "sub_1", status: "canceled" } }],
    ["never paid", { ...paid, subscription: { id: "sub_1", status: "incomplete" } }],
    ["no subscription", { ...paid, subscription: null }]
  ])("refuses a checkout that is %s", async (_name, session) => {
    retrieveSession.mockResolvedValue(session);
    expect(await passFromCheckout("cs_1")).toBeNull();
  });
});

describe("refreshPass", () => {
  it("doesn't ask Stripe again within a day", async () => {
    const recent = { ...pass, checkedAt: Date.now() - DAY / 2 };
    expect(await refreshPass(recent)).toBe(recent);
    expect(retrieveSubscription).not.toHaveBeenCalled();
  });

  it("renews an active subscription and ends a cancelled one", async () => {
    retrieveSubscription.mockResolvedValueOnce({ status: "active" }).mockResolvedValueOnce({ status: "canceled" });
    expect((await refreshPass(pass))?.checkedAt).toBeGreaterThan(Date.now() - DAY);
    expect(await refreshPass(pass)).toBeNull();
  });

  it("keeps access when Stripe can't be reached", async () => {
    retrieveSubscription.mockRejectedValue(new Error("offline"));
    expect(await refreshPass(pass)).toBe(pass);
  });
});
