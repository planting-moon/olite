import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { version } from "../package.json";
import { readFile } from "node:fs/promises";

import { checkPolicyText, checkPrivacyPolicy } from "../../lib/privacy-policy";
import { checkAgeSignals } from "./age-signals";
import { getCheck, listChecks } from "./checks";
import { scanSite } from "./site";

const NOTICE = "Informational rule check only. Not legal advice. No findings does not mean the project meets any law.";

const server = new McpServer(
  { name: "olite", version },
  {
    instructions: [
      "Olite is a pre-flight check for compliance issues. It runs on this computer and only reads files.",
      "For a mobile app and California's age signal law: run check_age_signals, read MOBILE_AGE_SIGNALS_V1 with get_check, then follow the code yourself.",
      "For a mobile app that children may use, a Google Play target audience rejection, or an app with an AI chat: run check_age_signals and read MOBILE_APP_CHILDREN_V1 with get_check.",
      "For a privacy policy or terms: run check_privacy_policy, then read PRIVACY_CONSISTENCY_V1 with get_check and compare the policy, the terms and what the code really does.",
      "For a website: run scan_site. To see everything available: list_checks.",
      "Report the pattern you saw, where it is, and the source's own words with a link. Never say a project violates or complies with a law, and never estimate fines.",
      "End every report with what was not checked and that it is not legal advice."
    ].join("\n")
  }
);

const readOnly = { readOnlyHint: true, destructiveHint: false };

function reply(value: object) {
  return { content: [{ type: "text" as const, text: JSON.stringify({ ...value, notice: NOTICE }, null, 2) }] };
}

server.registerTool(
  "check_age_signals",
  {
    title: "Check app age signals",
    description:
      "Search a mobile app's source code for how it asks for a person's age (California Digital Age Assurance Act, from January 1, 2027, COPPA and Google Play's Families policies), what personal data it may collect, and whether AI replies can be reported. Lists files and lines to review. Works with Swift, Kotlin, Java, Expo and React Native.",
    inputSchema: { path: z.string().describe("Full path to the app's folder") },
    annotations: { ...readOnly, openWorldHint: false }
  },
  async ({ path }) => reply(await checkAgeSignals(path))
);

server.registerTool(
  "scan_site",
  {
    title: "Scan a website",
    description:
      "Read a website's pages, starting from one URL, and list accessibility, privacy, consent and basic security issues visible in the HTML. Works on localhost too.",
    inputSchema: {
      url: z.string().describe("Page to start from"),
      maxPages: z.number().int().min(1).max(50).default(5),
      region: z.enum(["us", "eu"]).optional().describe("Which privacy rules to use. Leave out to let Olite guess from the page.")
    },
    annotations: { ...readOnly, openWorldHint: true }
  },
  async ({ url, maxPages, region }) => reply(await scanSite(url, maxPages, region))
);

server.registerTool(
  "check_privacy_policy",
  {
    title: "Check a privacy policy",
    description:
      "Read a privacy policy and list which topics it covers and which weren't found, with GDPR, CCPA and COPPA sources. Give a website or policy URL, or a policy file in the project. English only.",
    inputSchema: {
      url: z.string().optional().describe("The policy's address, or any page that links to it"),
      file: z.string().optional().describe("Full path to a policy saved as text, Markdown or HTML"),
      region: z.enum(["us", "eu"]).default("eu").describe("eu includes the US topics too")
    },
    annotations: { ...readOnly, openWorldHint: true }
  },
  async ({ url, file, region }) => {
    if (Boolean(url) === Boolean(file)) {
      throw new Error("Give either a url or a file.");
    }
    const nextStep =
      "Matching is by wording. Read the policy yourself and confirm each topic. Then read PRIVACY_CONSISTENCY_V1 with get_check, and compare the policy with the terms and with what the code really collects and sends.";
    if (url) {
      return reply({ ...(await checkPrivacyPolicy(url, region)), nextStep });
    }
    const text = (await readFile(file!, "utf8")).replace(/<[^>]+>/g, " ");
    return reply({ file, topics: checkPolicyText(text, region), nextStep });
  }
);

server.registerTool(
  "list_checks",
  {
    title: "List checks",
    description: "List the rules Olite knows, optionally only those for one platform or region. California (us-ca) includes US-wide rules.",
    inputSchema: {
      platform: z.enum(["ios", "android", "web", "social"]).optional(),
      region: z.enum(["us", "us-ca", "us-ny", "us-pa", "eu", "uk"]).optional()
    },
    annotations: { ...readOnly, openWorldHint: false }
  },
  async (filter) => reply({ checks: listChecks(filter) })
);

server.registerTool(
  "get_check",
  {
    title: "Read a check",
    description:
      "Read one rule by id, or a full skill sheet: MOBILE_AGE_SIGNALS_V1 (app age signals), MOBILE_APP_CHILDREN_V1 (apps children may use, Google Play Families, COPPA, AI chat), PRIVACY_CONSISTENCY_V1 (whether the privacy policy, terms and code agree) or SOCIAL_NATIVE_V1 (ads and disclosures on social media). Sheets include source quotes, links, and what to look for.",
    inputSchema: { id: z.string() },
    annotations: { ...readOnly, openWorldHint: false }
  },
  async ({ id }) => {
    const text = getCheck(id);
    if (!text) {
      throw new Error(`No check called "${id}". Use list_checks to see the ids.`);
    }
    return { content: [{ type: "text", text: `${text}\n\n${NOTICE}` }] };
  }
);

server.registerPrompt(
  "children_check",
  {
    title: "Check this app for children's rules",
    description: "Review a mobile app against Google Play's Families policies and the US children's privacy rule",
    argsSchema: { path: z.string().optional().describe("App folder. Leave out for the current project.") }
  },
  ({ path }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Use Olite to review ${path ? `the app in ${path}` : "the mobile app in this project"} for children's rules. First ask me which age groups are ticked in Play Console and who the app is for. Then run check_age_signals, read MOBILE_APP_CHILDREN_V1 with get_check, and follow the code. Give me a table with each age group and what it can reach, then the findings in the sheet's format. Don't change any code yet.`
        }
      }
    ]
  })
);

server.registerPrompt(
  "age_check",
  {
    title: "Check this app for age signal issues",
    description: "Review a mobile app against California's age signal law",
    argsSchema: { path: z.string().optional().describe("App folder. Leave out for the current project.") }
  },
  ({ path }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Use Olite to review ${path ? `the app in ${path}` : "the mobile app in this project"} for age signal issues. Run check_age_signals, read MOBILE_AGE_SIGNALS_V1 with get_check, then open the files it lists and follow the code. Report what you find in the sheet's format. Don't change any code yet.`
        }
      }
    ]
  })
);

server.registerPrompt(
  "privacy_consistency",
  {
    title: "Check that the policy, terms and code agree",
    description: "Compare a privacy policy with the terms of use and with what the code really does",
    argsSchema: { path: z.string().optional().describe("Project folder. Leave out for the current project.") }
  },
  ({ path }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Use Olite to check whether the privacy policy, the terms and the code agree in ${path ?? "this project"}. Read PRIVACY_CONSISTENCY_V1 with get_check and ask me its basic questions first. Then read the policy and terms in full, follow the code, and give me the comparison table and the findings in the sheet's format. Don't change any page or code yet.`
        }
      }
    ]
  })
);

async function main() {
  await server.connect(new StdioServerTransport());
}

main().catch((error) => {
  // stdout belongs to the MCP connection, so problems go to stderr.
  console.error(error);
  process.exit(1);
});
