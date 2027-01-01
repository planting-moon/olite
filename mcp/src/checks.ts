import catalog from "../../lib/legal-principles/catalog.json";
import { sheets, type Platform, type Region } from "./sheets";

export type CheckSummary = {
  id: string;
  title: string;
  platforms: Platform[];
  regions: Region[] | "any";
  priority: string;
  /** Which tool runs it, or "agent" when the agent follows the written rule itself. */
  runBy: "scan_site" | "check_age_signals + agent" | "check_privacy_policy + agent" | "agent";
};

const REGIONS_BY_LAW: Array<[RegExp, Region]> = [
  [/GDPR|ePrivacy/, "eu"],
  [/PECR|UK/, "uk"],
  [/CCPA|CPRA/, "us-ca"]
];

const STATE_PREFIXES: Record<string, Region> = { US: "us", CA: "us-ca", NY: "us-ny", PA: "us-pa" };

const catalogRules = catalog.domains.flatMap((domain) => domain.rules);

function regionsFor(laws: string[]): Region[] | "any" {
  const regions = REGIONS_BY_LAW.filter(([law]) => laws.some((name) => law.test(name))).map(([, region]) => region);
  return regions.length > 0 ? regions : "any";
}

export const allChecks: CheckSummary[] = [
  ...sheets.flatMap((sheet) =>
    sheet.rules.map((rule): CheckSummary => ({
      id: rule.id,
      title: rule.title,
      platforms: rule.id.startsWith("PLAY_") ? ["android"] : sheet.platforms,
      regions: [STATE_PREFIXES[rule.id.split("_")[0]] ?? sheet.region],
      priority: rule.priority,
      runBy:
        sheet.id === "PRIVACY_CONSISTENCY_V1"
          ? "check_privacy_policy + agent"
          : sheet.platforms.includes("ios")
            ? "check_age_signals + agent"
            : "agent"
    }))
  ),
  ...catalogRules.map((rule): CheckSummary => ({
    id: rule.id,
    title: rule.title,
    platforms: ["web"],
    regions: regionsFor(rule.legalAnchors.map((anchor) => anchor.instrument)),
    priority: rule.severity,
    runBy: rule.status === "implemented" ? "scan_site" : "agent"
  }))
];

// Asking for California also returns US-wide rules; asking for the US returns every state's.
function regionMatches(wanted: Region, regions: Region[] | "any"): boolean {
  return regions === "any" || regions.some((region) => region === wanted || wanted.startsWith(`${region}-`) || region.startsWith(`${wanted}-`));
}

export function listChecks(filter: { platform?: Platform; region?: Region }): CheckSummary[] {
  return allChecks.filter(
    (check) =>
      (!filter.platform || check.platforms.includes(filter.platform)) &&
      (!filter.region || regionMatches(filter.region, check.regions))
  );
}

export function getCheck(id: string): string | null {
  const wanted = id.trim().toLowerCase();

  for (const sheet of sheets) {
    if (sheet.id.toLowerCase() === wanted) {
      return sheet.text;
    }
    const rule = sheet.rules.find((entry) => entry.id.toLowerCase() === wanted);
    if (rule) {
      return `${rule.text}\n\n(From ${sheet.id}. Get that id for the full sheet, including how to word a finding.)`;
    }
  }

  const rule = catalogRules.find((entry) => entry.id === wanted);
  return rule ? JSON.stringify(rule, null, 2) : null;
}

export function catalogIdForTitle(title: string): string | undefined {
  return catalogRules.find((rule) => rule.title === title)?.id;
}
