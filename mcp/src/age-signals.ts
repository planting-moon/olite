import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

type Place = { file: string; line: number; text: string };
type Pattern = { ruleId: string; pattern: string; where: Place[]; nextStep: string };

export type AgeSignalReport = {
  project: string;
  filesRead: number;
  looksLikeMobileApp: boolean;
  ageRequest: { expo: Place[]; ios: Place[]; android: Place[]; iosEntitlement: Place[]; androidDependency: Place[] };
  startsCollecting: Place[];
  patterns: Pattern[];
  reviewNext: string[];
  notChecked: string[];
  skippedRules: string[];
};

const SKIP_FOLDERS = new Set([
  "node_modules", "Pods", "build", "dist", "DerivedData", "vendor", "coverage", "out", "target", "__tests__", "test", "tests"
]);
const READ = /\.(swift|mm?|kts?|java|[cm]?[jt]sx?|dart|json|plist|entitlements|gradle|toml|xml|ya?ml)$/i;
const CODE = /\.(swift|mm?|kt|java|[cm]?[jt]sx?|dart)$/i;
const SKIP_FILES = /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|pnpm-lock\.yaml|.*\.min\.js|.*\.d\.ts)$/i;
const MAX_FILES = 20_000;
const MAX_BYTES = 1_000_000;
const MAX_PLACES = 25;

const EXPO_CALL = /\brequestAgeRangeAsync\s*\(/;
const EXPO_ANDROID_CALL = /\brequestAgeSignalsAccessAsync\s*\(/;
const IOS_CALL = /\brequestAgeRange\s*\(|\bAgeRangeService\.shared\b/;
const ANDROID_CALL = /\b(checkAgeSignals|requestAgeSignalsAccess)\s*\(/;
const IOS_ENTITLEMENT = /com\.apple\.developer\.declared-age-range/;
const ANDROID_DEPENDENCY = /com\.google\.android\.play:age-signals/;
const COLLECTS = new RegExp(
  [
    String.raw`\bSentry\.init\s*\(`,
    String.raw`\bSentrySDK\.start\b`,
    String.raw`\bSentryAndroid\.init\s*\(`,
    String.raw`\bFirebaseApp\.configure\s*\(`,
    String.raw`\bFirebaseAnalytics\.getInstance\s*\(`,
    String.raw`\b(?:getAnalytics|initializeAnalytics)\s*\(`,
    String.raw`\bCrashlytics\.crashlytics\s*\(`,
    String.raw`\bMobileAds\b.*\b(?:initialize|start)\s*\(`,
    String.raw`\b(?:posthog|mixpanel|amplitude|analytics|Bugsnag)\.(?:init|initialize|setup|start)\s*\(`,
    String.raw`\bnew (?:PostHog|Mixpanel)\s*\(`,
    String.raw`<PostHogProvider\b`,
    String.raw`\bAppsFlyer\w*\.(?:initSdk|start)\s*\(`,
    String.raw`\brequestTrackingPermissionsAsync\s*\(|\brequestTrackingAuthorization\b`
  ].join("|")
);

type Config = { skipRules: string[]; ignorePaths: string[] };

function stringList(value: unknown, name: string): string[] {
  if (value === undefined) {
    return [];
  }
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== "string")) {
    throw new Error(`olite.config.json: "${name}" must be a list of text values.`);
  }
  return value;
}

async function readConfig(root: string): Promise<Config> {
  let raw: string;
  try {
    raw = await readFile(path.join(root, "olite.config.json"), "utf8");
  } catch {
    return { skipRules: [], ignorePaths: [] };
  }

  let config: Record<string, unknown>;
  try {
    config = JSON.parse(raw);
  } catch {
    throw new Error("olite.config.json is not valid JSON.");
  }
  return {
    skipRules: stringList(config.skipRules, "skipRules"),
    ignorePaths: stringList(config.ignorePaths, "ignorePaths").map((entry) => entry.replace(/\\/g, "/").replace(/^\.\/|\/+$/g, ""))
  };
}

async function listFiles(root: string, ignorePaths: string[]): Promise<{ files: string[]; complete: boolean }> {
  const files: string[] = [];
  const folders = [""];

  while (folders.length > 0) {
    const folder = folders.pop()!;
    // Links are neither files nor folders here, so the search can't leave the project.
    const entries = await readdir(path.join(root, folder), { withFileTypes: true }).catch(() => []);
    for (const entry of entries) {
      const relative = folder ? `${folder}/${entry.name}` : entry.name;
      if (ignorePaths.includes(relative)) {
        continue;
      }
      if (entry.isDirectory()) {
        if (!SKIP_FOLDERS.has(entry.name) && !entry.name.startsWith(".")) {
          folders.push(relative);
        }
      } else if (entry.isFile() && READ.test(entry.name) && !SKIP_FILES.test(relative)) {
        if (files.length >= MAX_FILES) {
          return { files, complete: false };
        }
        files.push(relative);
      }
    }
  }
  return { files, complete: true };
}

export async function checkAgeSignals(projectPath: string): Promise<AgeSignalReport> {
  const root = path.resolve(projectPath);
  const info = await stat(root).catch(() => null);
  if (!info?.isDirectory()) {
    throw new Error(`No folder found at ${root}.`);
  }

  const config = await readConfig(root);
  const { files, complete } = await listFiles(root, config.ignorePaths);

  const expo: Place[] = [];
  const expoAndroid: Place[] = [];
  const ios: Place[] = [];
  const android: Place[] = [];
  const iosEntitlement: Place[] = [];
  const androidDependency: Place[] = [];
  const startsCollecting: Place[] = [];
  const tooLarge: string[] = [];
  let isExpo = false;
  let hasIos = false;
  let hasAndroid = false;
  let filesRead = 0;

  for (const file of files) {
    const fullPath = path.join(root, file);
    const size = (await stat(fullPath).catch(() => null))?.size ?? 0;
    if (size > MAX_BYTES) {
      tooLarge.push(file);
      continue;
    }
    const content = await readFile(fullPath, "utf8").catch(() => null);
    if (content === null) {
      continue;
    }
    filesRead += 1;

    const isPackageFile = /(^|\/)package\.json$/.test(file);
    if (isPackageFile && /"(expo|react-native)"\s*:/.test(content)) {
      isExpo = true;
    }
    if (/\.swift$/i.test(file) || /(^|\/)Info\.plist$/.test(file)) {
      hasIos = true;
    }
    if (/(^|\/)AndroidManifest\.xml$/.test(file)) {
      hasAndroid = true;
    }

    const isCode = CODE.test(file);
    content.split(/\r?\n/).forEach((lineText, index) => {
      const text = lineText.trim();
      if (/^(\/\/|\/?\*|#|<!--)/.test(text)) {
        return;
      }
      const add = (list: Place[]) => list.push({ file, line: index + 1, text: text.slice(0, 160) });
      if (IOS_ENTITLEMENT.test(text)) add(iosEntitlement);
      if (ANDROID_DEPENDENCY.test(text)) add(androidDependency);
      if (!isCode) return;
      if (EXPO_CALL.test(text)) add(expo);
      if (EXPO_ANDROID_CALL.test(text)) add(expoAndroid);
      if (IOS_CALL.test(text)) add(ios);
      if (ANDROID_CALL.test(text)) add(android);
      if (COLLECTS.test(text)) add(startsCollecting);
    });
  }

  const looksLikeMobileApp = isExpo || hasIos || hasAndroid;
  const asksOnIos = expo.length > 0 || ios.length > 0;
  const asksOnAndroid = expo.length > 0 || android.length > 0;
  const asks = asksOnIos || asksOnAndroid;
  const found: Pattern[] = [];

  if (looksLikeMobileApp && !asks) {
    found.push({
      ruleId: "CA_AGE_SIGNAL_REQUEST",
      pattern: "No call asking Apple or Google for an age range was found.",
      where: [],
      nextStep: "Confirm that people in California can download the app, then read this rule with get_check."
    });
  }
  if (asksOnIos && iosEntitlement.length === 0) {
    found.push({
      ruleId: "CA_AGE_SIGNAL_REQUEST",
      pattern: "The iOS age range call was found, but the declared-age-range entitlement was not.",
      where: [...expo, ...ios],
      nextStep: "Check the entitlements file, or ios.entitlements in the Expo config."
    });
  }
  if (asks && hasIos && hasAndroid && asksOnIos !== asksOnAndroid) {
    found.push({
      ruleId: "CA_AGE_SIGNAL_REQUEST",
      pattern: `The age range call was found for ${asksOnIos ? "iOS" : "Android"} only, and the project has both platforms.`,
      where: [...ios, ...android],
      nextStep: "Check whether the other app is still offered in California."
    });
  }
  if (expo.length > 0 && expoAndroid.length === 0) {
    found.push({
      ruleId: "CA_AGE_SIGNAL_REQUEST",
      pattern: "requestAgeRangeAsync was found without requestAgeSignalsAccessAsync, which Android uses to ask for access.",
      where: expo,
      nextStep: "If the app is on Google Play, check how Android gets its answer."
    });
  }

  const reviewNext = asks
    ? [
        "Read MOBILE_AGE_SIGNALS_V1 with get_check, then open each place listed under ageRequest.",
        "Is the request made at launch, or only after sign-up or on a settings screen? (CA_AGE_SIGNAL_REQUEST)",
        "What decides who is asked, and is a failed or unavailable answer saved as if the person declined? (CA_AGE_SIGNAL_COVERAGE)",
        "Does each place under startsCollecting run only after the age answer? A file and line can't show the order, so follow the calls. (CA_AGE_ACTUAL_KNOWLEDGE)",
        "Follow the age answer everywhere it goes: network calls, analytics, crash reports, ads. (AGE_SIGNAL_MISUSE)"
      ]
    : ["Read MOBILE_AGE_SIGNALS_V1 with get_check before suggesting a change."];

  const notChecked = [
    "The order things run in, and where the age answer is sent. The agent has to read the code for that.",
    "Store privacy forms, privacy policy, store age rating, Play Console settings and countries of sale.",
    "Code inside installed packages, and test folders.",
    "Other states' and countries' age laws."
  ];
  if (!looksLikeMobileApp) notChecked.unshift("This folder doesn't look like a mobile app, so a missing age request was not reported.");
  if (!complete) notChecked.unshift(`Only the first ${MAX_FILES} files were read. Point the check at the app's own folder.`);
  if (tooLarge.length > 0) notChecked.push(`Files over 1 MB: ${tooLarge.slice(0, 10).join(", ")}${tooLarge.length > 10 ? ` and ${tooLarge.length - 10} more` : ""}.`);
  if (config.ignorePaths.length > 0) notChecked.push(`Ignored by olite.config.json: ${config.ignorePaths.join(", ")}.`);
  if (startsCollecting.length > MAX_PLACES) notChecked.push(`${startsCollecting.length - MAX_PLACES} more places under startsCollecting are not listed.`);

  return {
    project: root,
    filesRead,
    looksLikeMobileApp,
    ageRequest: { expo: [...expo, ...expoAndroid], ios, android, iosEntitlement, androidDependency },
    startsCollecting: startsCollecting.slice(0, MAX_PLACES),
    patterns: found.filter((entry) => !config.skipRules.includes(entry.ruleId)),
    reviewNext,
    notChecked,
    skippedRules: config.skipRules
  };
}
