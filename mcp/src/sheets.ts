import ageSignals from "../../skills/MOBILE_APP_AGE_SIGNALS.md";
import socialMedia from "../../skills/SOCIAL_MEDIA_COMPLIANCE.md";

export type Platform = "ios" | "android" | "web" | "social";
export type Region = "us" | "us-ca" | "us-ny" | "eu" | "uk";

export type SheetRule = { id: string; title: string; priority: string; text: string };
export type Sheet = {
  id: string;
  slug: string;
  title: string;
  platforms: Platform[];
  region: Region;
  text: string;
  rules: SheetRule[];
};

// Leave out our own to-do list and notes about our own apps.
function clean(markdown: string): string {
  return markdown
    .replace(/\r\n/g, "\n")
    .replace(/\n(?:---\n+)?# Before release\n[\s\S]*$/, "\n")
    .replace(/^\* \*\*Case study:\*\*.*\n/gm, "")
    .replace(' See "Before release" at the bottom.', " Not yet reviewed by a lawyer.")
    .trim();
}

function readSheet(markdown: string, info: Pick<Sheet, "slug" | "platforms" | "region">): Sheet {
  const text = clean(markdown);
  const id = /\*\*Skill ID:\*\*\s*`(\w+)`/.exec(text)?.[1];
  if (!id) {
    throw new Error(`${info.slug} has no Skill ID.`);
  }

  const rules: SheetRule[] = [];
  for (const section of text.split(/^(?=##? )/m)) {
    const ruleId = /Rule ID:(?:\*\*)?\s*`?([A-Z][A-Z0-9_]+)/.exec(section)?.[1];
    if (ruleId) {
      rules.push({
        id: ruleId,
        title: /^## (.*)/.exec(section)?.[1] ?? ruleId,
        priority: /(?:Priority|Severity):(?:\*\*)?\s*(.+)/.exec(section)?.[1]?.trim() ?? "Not set",
        text: section.replace(/\n---\s*$/, "").trim()
      });
    }
  }

  return { id, title: /^# (?:Olite Skill Sheet: )?(.*)/.exec(text)?.[1] ?? id, text, rules, ...info };
}

export const sheets: Sheet[] = [
  readSheet(ageSignals, { slug: "mobile-app-age-signals", platforms: ["ios", "android"], region: "us-ca" }),
  readSheet(socialMedia, { slug: "social-media-disclosures", platforms: ["social"], region: "us" })
];
