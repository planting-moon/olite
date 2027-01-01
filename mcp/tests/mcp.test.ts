import { execFileSync } from "node:child_process";
import { createServer, type Server } from "node:http";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// These run the bundled file from an empty folder, the way someone who downloaded it would.
const mcpRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let work: string;
let client: Client;
let site: Server;

beforeAll(async () => {
  work = mkdtempSync(path.join(tmpdir(), "olite-mcp-"));
  execFileSync(process.execPath, [path.join(mcpRoot, "build.mjs"), work]);
  client = new Client({ name: "test", version: "1" });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [path.join(work, "olite-mcp.cjs")], cwd: work }));
  site = createServer((request, response) => {
    if (request.url !== "/") {
      response.writeHead(404).end();
      return;
    }
    response.setHeader("content-type", "text/html").end("<html><body><img src='a.png'></body></html>");
  });
  await new Promise<void>((resolve) => site.listen(0, "127.0.0.1", resolve));
}, 60_000);

afterAll(async () => {
  await client?.close();
  site?.close();
  if (work) rmSync(work, { recursive: true, force: true });
});

async function call(name: string, args: Record<string, unknown> = {}) {
  const result = (await client.callTool({ name, arguments: args })) as { isError?: boolean; content: Array<{ text: string }> };
  return { isError: result.isError ?? false, text: result.content[0].text };
}

function project(name: string, files: Record<string, string>): string {
  const root = path.join(work, name);
  for (const [file, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), content);
  }
  return root;
}

async function checkApp(name: string, files: Record<string, string>) {
  return JSON.parse((await call("check_age_signals", { path: project(name, files) })).text);
}

const expoPackage = { "package.json": '{\n"dependencies": {\n"expo": "58"\n}\n}' };

describe("the rules", () => {
  it("filters by platform and region", async () => {
    const ids = async (filter: object) => JSON.parse((await call("list_checks", { ...filter })).text).checks.map((check: { id: string }) => check.id);
    const california = await ids({ platform: "ios", region: "us-ca" });
    expect(california).toContain("CA_AGE_SIGNAL_REQUEST");
    expect(california).not.toContain("privacy.no-cookie-policy-link");
    expect(await ids({ platform: "ios", region: "eu" })).toEqual([]);
    expect(california).toContain("COPPA_COLLECTION_BEFORE_CONSENT");
    expect(california).not.toContain("PLAY_FAMILIES_ADS");
    expect(await ids({ platform: "android", region: "us" })).toEqual(expect.arrayContaining(["PLAY_FAMILIES_ADS", "US_AGE_SIGNAL_OTHER_PLACES"]));
    expect(await ids({ platform: "web", region: "us" })).toContain("POLICY_TERMS_CONFLICT");
    expect(await ids({ platform: "social", region: "us" })).not.toContain("POLICY_TERMS_CONFLICT");
    expect(await ids({ platform: "social", region: "us-ny" })).toContain("NY_GBL_396B_SYNTHETIC_PERFORMER");
    expect(await ids({ platform: "social", region: "us-ca" })).toContain("CA_SB1050_SYNTHETIC_PERFORMER");
    expect(await ids({ platform: "social", region: "us-pa" })).toContain("PA_ACT99_SYNTHETIC_CONTENT");
    expect(await ids({ platform: "social", region: "us-ca" })).not.toContain("NY_GBL_396B_SYNTHETIC_PERFORMER");
  });

  it("returns every rule it lists", async () => {
    const { checks } = JSON.parse((await call("list_checks")).text);
    const ids = checks.map((check: { id: string }) => check.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect((await call("get_check", { id })).isError).toBe(false);
  });

  it("leaves our own notes out of the sheet", async () => {
    for (const id of ["MOBILE_AGE_SIGNALS_V1", "MOBILE_APP_CHILDREN_V1", "PRIVACY_CONSISTENCY_V1"]) {
      const { text } = await call("get_check", { id });
      expect(text).toContain("Not yet reviewed by a lawyer");
      expect(text).toContain("How to word a finding");
      expect(text).not.toMatch(/Before release|Case study|FreeSurf/);
    }
  });

  it("gives every section of a sheet an id", async () => {
    for (const id of ["MOBILE_AGE_SIGNALS_V1", "MOBILE_APP_CHILDREN_V1", "PRIVACY_CONSISTENCY_V1", "SOCIAL_NATIVE_V1"]) {
      const { text } = await call("get_check", { id });
      expect(text.match(/^## /gm)?.length).toBe(text.match(/^\* \*\*Rule ID:/gm)?.length);
      expect(text).not.toContain("Before release");
      // Each quote sits right under a link to the document it came from.
      expect(text.match(/^ {2}\* \[[^\]]+\]\(https:[^)]+\).*:\n {4}> "/gm)?.length).toBe(text.match(/^ {4}> "/gm)?.length);
    }
  });

  it("says so when a rule doesn't exist", async () => {
    expect((await call("get_check", { id: "nope" })).isError).toBe(true);
  });
});

describe("check_age_signals", () => {
  it("reports an app that never asks, and lists what it starts", async () => {
    const report = await checkApp("silent", { ...expoPackage, "App.tsx": "// requestAgeRangeAsync()\nSentry.init({});" });
    expect(report.patterns.map((entry: { ruleId: string }) => entry.ruleId)).toEqual(["CA_AGE_SIGNAL_REQUEST"]);
    expect(report.startsCollecting).toEqual([{ file: "App.tsx", line: 2, text: "Sentry.init({});" }]);
  });

  it("finds no pattern in an app that asks on both platforms", async () => {
    const report = await checkApp("asks", {
      ...expoPackage,
      "app.json": '{"ios":{"entitlements":{"com.apple.developer.declared-age-range":true}}}',
      "age.ts": "await AgeRange.requestAgeSignalsAccessAsync();\nawait AgeRange.requestAgeRangeAsync({});"
    });
    expect(report.patterns).toEqual([]);
    expect(report.notChecked.length).toBeGreaterThan(0);
  });

  it("notices a missing entitlement in a Swift app", async () => {
    const report = await checkApp("swift", { "App.swift": "let r = try await AgeRangeService.shared.requestAgeRange(ageGates: 13)" });
    expect(report.patterns).toHaveLength(1);
    expect(report.patterns[0].pattern).toContain("entitlement");
  });

  it("ignores installed packages and doesn't treat a website as an app", async () => {
    const report = await checkApp("website", { "index.js": "hello()", "node_modules/x/a.js": "requestAgeRangeAsync()" });
    expect(report.looksLikeMobileApp).toBe(false);
    expect(report.patterns).toEqual([]);
    expect(report.ageRequest.expo).toEqual([]);
  });

  it("follows olite.config.json and rejects a broken one", async () => {
    const report = await checkApp("config", { ...expoPackage, "olite.config.json": '{"skipRules":["CA_AGE_SIGNAL_REQUEST"],"ignorePaths":["old"]}', "old/a.ts": "Sentry.init()" });
    expect(report.patterns).toEqual([]);
    expect(report.startsCollecting).toEqual([]);
    expect(report.skippedRules).toEqual(["CA_AGE_SIGNAL_REQUEST"]);
    expect((await call("check_age_signals", { path: project("broken", { "olite.config.json": "{" }) })).isError).toBe(true);
  });

  it("groups personal data by kind and skips permissions the app removes", async () => {
    const report = await checkApp("data", {
      ...expoPackage,
      "app.json": '{\n"permissions": ["android.permission.RECORD_AUDIO"],\n"blockedPermissions": [\n"android.permission.ACCESS_FINE_LOCATION"\n]\n}',
      "AndroidManifest.xml": '<uses-permission android:name="android.permission.READ_CONTACTS" tools:node="remove"/>\n<uses-permission android:name="com.google.android.gms.permission.AD_ID"/>',
      "api.ts": 'fetch(url, { headers: { "X-Device-Id": id } });\nconst { data } = await supabase.auth.signUp({ email });'
    });
    expect(report.dataTypes.map((entry: { kind: string }) => entry.kind)).toEqual(["advertising ID", "device or install ID", "microphone", "account or email"]);
    expect(report.patterns.map((entry: { ruleId: string }) => entry.ruleId)).toContain("PLAY_FAMILIES_IDENTIFIERS");
  });

  it("notices an age screen that gives the answer away, but not a neutral one", async () => {
    const hint = await checkApp("hint", { ...expoPackage, "Gate.tsx": "<Text>You must be 13 or older</Text>\n<Button title='I am over 18' />" });
    expect(hint.ageScreen.hintsAtAge).toHaveLength(2);
    expect(hint.patterns.map((entry: { ruleId: string }) => entry.ruleId)).toContain("APP_AGE_SCREEN_NEUTRAL");
    const neutral = await checkApp("neutral", { ...expoPackage, "Gate.tsx": 'const title = "When were you born?";\nif (age < 13) return "under13";\nconst rows = "13 items";' });
    expect(neutral.ageScreen.hintsAtAge).toEqual([]);
    expect(neutral.ageScreen.asksBirthday).toHaveLength(1);
  });

  it("asks about reporting when an app talks to an AI service", async () => {
    const ids = (report: { patterns: Array<{ ruleId: string }> }) => report.patterns.map((entry) => entry.ruleId);
    const ai = 'fetch("https://api.openai.com/v1/chat/completions")';
    expect(ids(await checkApp("ai", { ...expoPackage, "chat.ts": ai }))).toContain("PLAY_AI_CONTENT_REPORTING");
    const speech = 'fetch("https://api.openai.com/v1/audio/speech");\nconst id = await getDeviceId();';
    const reader = await checkApp("speech", { ...expoPackage, "read.ts": speech });
    expect(ids(reader)).not.toContain("PLAY_AI_CONTENT_REPORTING");
    expect(reader.dataTypes).toEqual([]);
    expect(ids(await checkApp("ai-report", { ...expoPackage, "chat.ts": `${ai}\nawait reportReply(text);` }))).not.toContain("PLAY_AI_CONTENT_REPORTING");
  });

  it("gives an error for a folder that isn't there", async () => {
    expect((await call("check_age_signals", { path: path.join(work, "missing") })).isError).toBe(true);
  });
});

describe("check_privacy_policy", () => {
  it("reads a policy file, and asks for one input only", async () => {
    const file = path.join(project("policy", { "privacy.md": "We use cookies. We keep data for 30 days after you leave." }), "privacy.md");
    const { topics } = JSON.parse((await call("check_privacy_policy", { file })).text);
    const found = topics.filter((topic: { found: boolean }) => topic.found).map((topic: { id: string }) => topic.id);
    expect(found).toEqual(expect.arrayContaining(["policy.cookies", "policy.retention"]));
    expect(found).not.toContain("policy.complaint");
    expect((await call("check_privacy_policy", {})).isError).toBe(true);
  });
});

describe("scan_site", () => {
  it("scans a local site", async () => {
    const { port } = site.address() as AddressInfo;
    const report = JSON.parse((await call("scan_site", { url: `http://127.0.0.1:${port}/`, maxPages: 1 })).text);
    expect(report.pagesScanned).toBe(1);
    expect(report.issues.map((issue: { id: string }) => issue.id)).toContain("accessibility.missing-alt");
  });

  it("gives an error, not a clean result, when the page can't be read", async () => {
    const { port } = site.address() as AddressInfo;
    expect((await call("scan_site", { url: `http://127.0.0.1:${port}/missing`, maxPages: 1 })).isError).toBe(true);
  });
});
