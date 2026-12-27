import { applyIssueGuidanceToSiteResult } from "../../lib/issue-guidance";
import { scanPublicSite, type PrivacyRegion } from "../../lib/scanner-core";
import { catalogIdForTitle } from "./checks";

export async function scanSite(url: string, maxPages: number, region?: PrivacyRegion) {
  const result = applyIssueGuidanceToSiteResult(await scanPublicSite({ startUrl: url, maxPages, privacyRegion: region }));
  const failures = result.limitationNotes.filter((note) => note.startsWith("Could not scan"));

  if (result.scannedPages === 0) {
    throw new Error(`No page could be read, so nothing was checked. ${failures.join(" ")}`);
  }

  // One entry per kind of issue, so ten pages with the same footer don't produce ten findings.
  const byTitle = new Map<string, { id?: string; layer: string; title: string; detail: string; severity: string; confidence?: string; suggestedFix?: string; pageCount: number; pages: string[]; examples: string[] }>();
  for (const issue of Object.values(result.issuesByLayer).flat()) {
    const entry = byTitle.get(issue.title) ?? {
      id: catalogIdForTitle(issue.title),
      layer: issue.layer,
      title: issue.title,
      detail: issue.detail,
      severity: issue.severity,
      confidence: issue.confidenceLevel,
      suggestedFix: issue.suggestedFix,
      pageCount: 0,
      pages: [],
      examples: []
    };
    entry.pageCount += 1;
    if (entry.pages.length < 5) entry.pages.push(issue.pageUrl);
    for (const evidence of issue.evidence ?? []) {
      if (entry.examples.length < 3) entry.examples.push(evidence.snippet);
    }
    byTitle.set(issue.title, entry);
  }

  return {
    url: result.normalizedUrl,
    pagesScanned: result.scannedPages,
    pagesFound: result.discoveredPages,
    issues: [...byTitle.values()],
    notChecked: [
      "Anything that only appears after JavaScript runs. This reads the HTML the server sends.",
      "Color contrast, keyboard use, and what cookies or trackers do before and after a consent choice.",
      "Pages behind a sign-in.",
      ...(result.discoveredPages > result.scannedPages ? [`${result.discoveredPages - result.scannedPages} pages that were found but not scanned.`] : []),
      ...failures
    ]
  };
}
