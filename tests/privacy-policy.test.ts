import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { checkPolicyText, checkPrivacyPolicy } from "../lib/privacy-policy";

const FULL = `Last updated: May 1, 2026. We collect information you provide, such as your email. We use your information to
run the service. Our legal basis is legitimate interests. We share data with service providers. We transfer data outside
the EEA using standard contractual clauses. We keep account data for 30 days after you close it. You have the right to
access and delete your data. You can withdraw your consent at any time. You may lodge a complaint with a supervisory
authority. We do not sell personal information. We honor Global Privacy Control. We use cookies. The service is not for
children under 13. Questions? Email privacy@example.com.`;

const missing = (text: string, region: "us" | "eu" = "eu") =>
  checkPolicyText(text, region).filter((topic) => !topic.found).map((topic) => topic.id);

describe("checkPolicyText", () => {
  it("finds every topic in a full policy, and shows the sentence", () => {
    expect(missing(FULL)).toEqual([]);
    expect(checkPolicyText(FULL).find((topic) => topic.id === "policy.retention")?.excerpt).toBe(
      "We keep account data for 30 days after you close it."
    );
  });

  it("reports topics that aren't there", () => {
    const ids = missing("We collect your email. We use cookies.");
    expect(ids).toEqual(expect.arrayContaining(["policy.retention", "policy.complaint", "policy.gpc", "policy.children"]));
    expect(ids).not.toContain("policy.cookies");
  });

  it("leaves EU-only topics out for US sites", () => {
    expect(missing("Nothing here.", "us")).not.toContain("policy.complaint");
  });
});

describe("checkPrivacyPolicy", () => {
  let server: Server;
  let base: string;
  const filler = "This sentence is only here to make the page long enough. ".repeat(15);

  beforeAll(async () => {
    const pages: Record<string, string> = {
      "/": `<a href="/privacy-choices">Your privacy choices</a><a href="/legal">Privacy Policy</a>`,
      "/legal": `<html lang="en"><title>Privacy Policy</title><nav>We use cookies</nav><main><ul><li>${filler}</li><li>We do not sell personal information.</li></ul></main></html>`,
      "/none": "<p>Hello</p>",
      "/policies/privacy-policy": `<title>Privacy Policy</title><main>${filler}</main>`,
      "/privacy-js": `<title>Privacy Policy</title><a href="/privacy-js">Privacy Policy</a><div id="root"></div>`,
      "/privacy-de": `<html lang="de"><title>Privacy</title><main>${filler}</main></html>`
    };
    server = createServer((request, response) => {
      const page = pages[request.url ?? ""];
      response.writeHead(page ? 200 : 404, { "content-type": "text/html" }).end(page);
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => void server.close());

  it("follows the policy link from a homepage and ignores menus", async () => {
    const result = await checkPrivacyPolicy(base);
    expect(result.policyUrl).toBe(`${base}/legal`);
    expect(result.topics.find((topic) => topic.id === "policy.cookies")?.found).toBe(false);
    expect(result.topics.find((topic) => topic.id === "policy.sale-sharing")?.found).toBe(true);
  });

  it("tries the usual addresses when there's no link", async () => {
    expect((await checkPrivacyPolicy(`${base}/none`)).policyUrl).toBe(`${base}/policies/privacy-policy`);
  });

  it("gives an error instead of a list of missing topics when it can't read the policy", async () => {
    await expect(checkPrivacyPolicy(base.replace("127.0.0.1", "localhost") + "/none-here")).rejects.toThrow("404");
    await expect(checkPrivacyPolicy(`${base}/privacy-js`)).rejects.toThrow("too little text");
    await expect(checkPrivacyPolicy(`${base}/privacy-de`)).rejects.toThrow("only reads English");
  });
});
