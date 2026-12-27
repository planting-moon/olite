import * as cheerio from "cheerio";

import { normalizeLink, normalizeText, normalizeUrl, truncateText } from "./scan/helpers";
import type { PrivacyRegion } from "./scan/types";
import { fetchHtmlPage } from "./scanner-core";

const GDPR_13 = { name: "GDPR Article 13", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679" };
const CA_AG = { name: "California Attorney General, CCPA", url: "https://oag.ca.gov/privacy/ccpa" };
const COPPA_NOTICE = { name: "COPPA Rule, 16 CFR § 312.4", url: "https://www.law.cornell.edu/cfr/text/16/312.4" };

type Topic = {
  id: string;
  title: string;
  /** Leave out topics that only one region's rules ask for. */
  region?: PrivacyRegion;
  match: RegExp;
  why: string;
  quote?: string;
  source?: { name: string; url: string };
};

const TOPICS: Topic[] = [
  {
    id: "policy.contact",
    title: "Who runs the site and how to reach them",
    match: /[\w.+-]+@[\w-]+\.\w+|\b(contact us|how to contact|write to us|reach us|data protection officer)\b/i,
    why: "People need a way to ask questions or make a request.",
    quote: "the identity and the contact details of the controller",
    source: GDPR_13
  },
  {
    id: "policy.data-collected",
    title: "What information is collected",
    match: /\b(information|data) (that )?(we|you|is|are)\b[^.]{0,40}\b(collect|provide|gather|obtain|receive)|\b(we|may|also|automatically) (may )?(collect|gather)\b|\bcategories of (personal )?(information|data)\b/i,
    why: "This is the core of a privacy policy.",
    quote:
      "A business’s privacy policy is a written statement that gives a broad picture of its online and offline practices for the collection, use, sharing, and sale of consumers’ personal information.",
    source: CA_AG
  },
  {
    id: "policy.purposes",
    title: "Why it is used",
    match: /\b(how|why) (do )?we (use|process)\b|\bwe (may )?(also )?(use|process) (your|the|this|personal|information|data)\b|\bpurposes? (of|for)\b|\bused (to|for)\b/i,
    why: "People should be able to see the reason for each kind of data.",
    quote: "the purposes of the processing for which the personal data are intended as well as the legal basis for the processing",
    source: GDPR_13
  },
  {
    id: "policy.legal-basis",
    title: "The legal basis for using it",
    region: "eu",
    match: /\b(legal|lawful) (basis|bases|grounds?)\b|\blegitimate interests?\b|\bperformance of (a|the|our) contract\b/i,
    why: "The GDPR asks for the legal basis as well as the purpose.",
    quote: "the purposes of the processing for which the personal data are intended as well as the legal basis for the processing",
    source: GDPR_13
  },
  {
    id: "policy.recipients",
    title: "Who receives it",
    match: /\bthird[- ]part(y|ies)\b|\bservice providers?\b|\b(sub-?)?processors?\b|\bwe (may |do not |don['’]t |never )?(share|disclose|sell)\b/i,
    why: "Covers companies like analytics, hosting, payment and ad providers.",
    quote: "the recipients or categories of recipients of the personal data, if any",
    source: GDPR_13
  },
  {
    id: "policy.transfers",
    title: "Transfers to other countries",
    region: "eu",
    match: /\b(international|cross-border|overseas) (data )?transfers?\b|\btransfer(red|s)?\b[^.]{0,80}\b(countr|outside|united states|EEA|international)|\bstandard contractual clauses\b|\badequacy decision\b/i,
    why: "Matters when data leaves the EU, including to a US hosting or analytics company.",
    quote: "the fact that the controller intends to transfer personal data to a third country or international organisation",
    source: GDPR_13
  },
  {
    id: "policy.retention",
    title: "How long it is kept",
    match: /\bretention\b|\bretain(ed|s)?\b|\b(keep|kept|store[ds]?)\b[^.]{0,60}\b(as long as|days|months|years|until|period)\b|\bhow long\b/i,
    why: "A period, or how the period is decided.",
    quote: "the period for which the personal data will be stored, or if that is not possible, the criteria used to determine that period",
    source: GDPR_13
  },
  {
    id: "policy.rights",
    title: "How to see, correct or delete it",
    match: /\b(right to|request(ing)?|ask us to|you (can|may)( also)?)\b[^.]{0,60}\b(access|delet\w+|eras\w+|correct\w*|rectif\w+|know)\b|\b(your|privacy|consumer|data subject) rights\b/i,
    why: "Should include how to make a request, not only that the right exists.",
    quote:
      "The CCPA requires business privacy policies to include information on consumers’ privacy rights and how to exercise them",
    source: CA_AG
  },
  {
    id: "policy.withdraw-consent",
    title: "How to withdraw consent",
    region: "eu",
    match: /\bwithdraw\w*\b[^.]{0,40}\bconsent\b|\bconsent\b[^.]{0,60}\bwithdr[ae]w\w*\b|\brevoke\b[^.]{0,30}\bconsent\b/i,
    why: "Applies when consent is the reason for using the data.",
    quote: "the existence of the right to withdraw consent at any time",
    source: GDPR_13
  },
  {
    id: "policy.complaint",
    title: "The right to complain to a regulator",
    region: "eu",
    match: /\bsupervisory authority\b|\bdata protection authority\b|\b(lodge|file|make|submit) a complaint\b|\binformation commissioner\b/i,
    why: "EU visitors can go to their data protection authority.",
    quote: "the right to lodge a complaint with a supervisory authority",
    source: GDPR_13
  },
  {
    id: "policy.sale-sharing",
    title: "Whether data is sold or shared, and how to opt out",
    region: "us",
    match: /\b(do not|don['’]t|never|not) (sell|rent)\b|\b(sell|sale)\b[^.]{0,60}\b(personal|information|data)\b|\bopt[- ]?out of\b[^.]{0,40}\b(sale|sharing|targeted)\b/i,
    why: "Saying clearly that you don't sell data counts too.",
    quote: "If the business does, it must also include that link in its privacy policy.",
    source: CA_AG
  },
  {
    id: "policy.gpc",
    title: "Global Privacy Control",
    region: "us",
    match: /\bglobal privacy control\b|\bGPC\b|\bopt-?out preference signals?\b/i,
    why: "Relevant if the business sells or shares personal information.",
    quote:
      "For businesses that collect personal information from consumers online, one acceptable method for consumers to opt-out of sales or sharing is via a user-enabled global privacy control, like the GPC.",
    source: CA_AG
  },
  {
    id: "policy.cookies",
    title: "Cookies and tracking",
    match: /\bcookies?\b|\btracking technolog/i,
    why: "Visitors should be able to find out what is set and how to turn it off."
  },
  {
    id: "policy.children",
    title: "Children's data",
    match: /\bchild(ren)?\b|\bminors?\b|\bunder (the age of )?(13|16|18)\b/i,
    why: "Many sites only need a short statement. Sites used by children need much more.",
    quote:
      "an operator must post a prominent and clearly labeled link to an online notice of its information practices with regard to children",
    source: COPPA_NOTICE
  },
  {
    id: "policy.date",
    title: "When it was last updated",
    match: /\b(last )?(updated|revised|modified|effective)( date)?\b[^.]{0,20}\d|\beffective (date|as of|from)\b/i,
    why: "Shows visitors whether the policy is current."
  }
];

export type PolicyTopicResult = {
  id: string;
  title: string;
  found: boolean;
  /** The sentence that matched, so a person can judge whether it really covers the topic. */
  excerpt?: string;
  why: string;
  quote?: string;
  source?: { name: string; url: string };
};

export type PolicyCheckResult = {
  policyUrl: string;
  title: string;
  wordCount: number;
  topics: PolicyTopicResult[];
  notChecked: string[];
};

const MIN_LENGTH = 700;

function excerptAround(text: string, index: number): string {
  const before = text.slice(Math.max(0, index - 200), index);
  const start = index - before.length + Math.max(before.lastIndexOf(". ") + 1, 0);
  const rest = text.slice(start);
  const end = rest.slice(index - start).search(/[.!?](\s|$)/);
  return truncateText((end === -1 ? rest : rest.slice(0, index - start + end + 1)).trim(), 260);
}

export function checkPolicyText(text: string, region: PrivacyRegion = "eu"): PolicyTopicResult[] {
  const clean = normalizeText(text);

  // "Including EU users" also has US visitors, so it gets every topic.
  return TOPICS.filter((topic) => region === "eu" || topic.region !== "eu").map(({ id, title, match, why, quote, source }) => {
    const excerpts = Array.from(clean.matchAll(new RegExp(match.source, "gi")), (hit) => excerptAround(clean, hit.index)).slice(0, 20);
    // A full sentence is better evidence than a heading or a table of contents.
    const excerpt = excerpts.find((entry) => entry.split(" ").length >= 6) ?? excerpts[0];
    return { id, title, found: excerpts.length > 0, excerpt, why, quote, source };
  });
}

function readPage(html: string) {
  const $ = cheerio.load(html);
  const lang = normalizeText($("html").attr("lang")).toLowerCase();
  const title = normalizeText($("title").first().text());
  const heading = normalizeText($("h1").first().text());
  $("script, style, noscript, template, svg, nav, header, footer, [role='navigation'], [role='dialog']").remove();
  // End each heading and list item like a sentence, so it doesn't run into the next one.
  $("p, li, h1, h2, h3, h4, h5, h6, td, th, div").each((_, element) => {
    $(element).append(/[.!?:;,]\s*$/.test($(element).text()) ? " " : ". ");
  });
  $("br").replaceWith(" ");
  const main = normalizeText($("main, [role='main'], article").first().text());
  const text = main.length >= MIN_LENGTH ? main : normalizeText($("body").text());
  return { lang, title, heading, text };
}

function findPolicyLink(html: string, pageUrl: string): string | null {
  const $ = cheerio.load(html);
  const base = new URL(pageUrl);
  let best: { url: string; rank: number } | null = null;

  for (const element of $("a[href]").get()) {
    const label = normalizeText($(element).text() || $(element).attr("aria-label"));
    const href = $(element).attr("href") ?? "";
    const url = normalizeLink(base, href);
    if (!url || !/^https?:/.test(url)) {
      continue;
    }
    const rank = /privacy (policy|notice|statement)/i.test(label)
      ? 3
      : /privacy[-_]?(policy|notice|statement)/i.test(href)
        ? 2
        : /privacy/i.test(label) && !/(choices|settings|rights|preferences|cent(er|re))/i.test(label)
          ? 1
          : 0;
    if (rank > (best?.rank ?? 0)) {
      best = { url, rank };
    }
  }
  return best?.url ?? null;
}

function isPolicy(page: ReturnType<typeof readPage>, url: string): boolean {
  return /privacy/i.test(`${page.title} ${page.heading} ${new URL(url).pathname}`) && page.text.length >= MIN_LENGTH;
}

// Some sites, shops especially, only add the link with JavaScript.
async function tryUsualAddresses(siteUrl: string) {
  for (const path of ["/privacy-policy", "/privacy", "/policies/privacy-policy"]) {
    const found = await fetchHtmlPage(new URL(path, siteUrl)).catch(() => null);
    if (found && isPolicy(readPage(found.html), found.response.url)) {
      return found;
    }
  }
  return null;
}

export async function checkPrivacyPolicy(rawUrl: string, region: PrivacyRegion = "eu"): Promise<PolicyCheckResult> {
  const { response, html } = await fetchHtmlPage(normalizeUrl(rawUrl));
  let policyUrl = response.url;
  let page = readPage(html);

  if (!isPolicy(page, policyUrl)) {
    const link = findPolicyLink(html, policyUrl);
    const policy = link ? await fetchHtmlPage(new URL(link)) : await tryUsualAddresses(policyUrl);
    if (!policy) {
      throw new Error("No privacy policy link was found on this page. Enter the policy's own address instead.");
    }
    policyUrl = policy.response.url;
    page = readPage(policy.html);
  }

  if (page.text.length < MIN_LENGTH) {
    throw new Error(`The policy at ${policyUrl} had too little text to check. It may load with JavaScript, which this tool can't read.`);
  }
  if (page.lang && !page.lang.startsWith("en")) {
    throw new Error(`The policy at ${policyUrl} doesn't look like it's in English, and this tool only reads English.`);
  }

  return {
    policyUrl,
    title: page.title || page.heading || policyUrl,
    wordCount: page.text.split(" ").length,
    topics: checkPolicyText(page.text, region),
    notChecked: [
      ...(/privacy/i.test(`${page.title} ${page.heading}`)
        ? []
        : ["Which document each match came from. This page may also hold terms or other policies, so check the sentences shown."]),
      "Whether the policy is accurate, complete, or matches what the site really does.",
      "Whether each law applies to this business.",
      "Topics worded in an unusual way, or kept on a separate page such as a cookie policy."
    ]
  };
}
