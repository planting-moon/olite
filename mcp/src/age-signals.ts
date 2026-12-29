import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

type Place = { file: string; line: number; text: string };
type Pattern = { ruleId: string; pattern: string; where: Place[]; nextStep: string };

type DataKind = { kind: string; where: Place[]; more: number };

export type AgeSignalReport = {
  project: string;
  filesRead: number;
  looksLikeMobileApp: boolean;
  ageRequest: { expo: Place[]; ios: Place[]; android: Place[]; iosEntitlement: Place[]; androidDependency: Place[] };
  startsCollecting: Place[];
  /** Personal data the app may collect, by kind, for the agent to compare with each age group. */
  dataTypes: DataKind[];
  ageScreen: { asksBirthday: Place[]; hintsAtAge: Place[] };
  aiContent: { calls: Place[]; reporting: Place[] };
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

// What counts as a sign of each kind. Permission names also match in manifests and config files.
const DATA_KINDS: Array<[kind: string, pattern: RegExp]> = [
  ["advertising ID", /\bAD_ID\b|\bAdvertisingIdClient\b|\bASIdentifierManager\b|\badvertisingIdentifier\b|\bgetAdvertisingId\w*\s*\(/],
  ["ads", /\bMobileAds\b|\b(?:BannerAd|InterstitialAd|RewardedAd|NativeAd|AppOpenAd|GADBannerView|AdView)\b/],
  ["device or install ID", /\bANDROID_ID\b|\bidentifierForVendor\b|\bget(?:AndroidId|IosIdForVendorAsync|UniqueId)\s*\(|["'`](?:x-)?(?:device|install(?:ation)?)[-_]id["'`]/i],
  ["phone or network ID", /\bget(?:Imei|SubscriberId|SimSerialNumber|Line1Number|MacAddress|BSSID|SSID)\s*\(|\bREAD_PHONE_(?:STATE|NUMBERS)\b/],
  ["location", /\bACCESS_(?:FINE|COARSE|BACKGROUND)_LOCATION\b|\bNSLocation\w*UsageDescription\b|\bCLLocationManager\b|\bFusedLocationProviderClient\b|\b(?:getCurrentPosition|watchPosition)(?:Async)?\s*\(/],
  ["microphone", /\bRECORD_AUDIO\b|\bNSMicrophoneUsageDescription\b|\bAVAudioRecorder\b|\bMediaRecorder\b|\brequestRecordingPermissionsAsync\s*\(/],
  ["camera or photos", /\bpermission\.CAMERA\b|\bNS(?:Camera|PhotoLibrary)UsageDescription\b|\bREAD_MEDIA_(?:IMAGES|VIDEO)\b|\blaunch(?:Camera|ImageLibrary)(?:Async)?\s*\(/],
  ["contacts", /\bREAD_CONTACTS\b|\bNSContactsUsageDescription\b|\bCNContactStore\b|\bgetContactsAsync\s*\(/],
  ["push token", /\bget(?:Expo|Device)PushTokenAsync\s*\(|\bregisterForRemoteNotifications\s*\(|\bFirebaseMessaging\.getInstance\b|\bmessaging\(\)\.getToken\s*\(/],
  ["account or email", /\b(?:signUp|signInWith\w+|createUserWithEmailAndPassword|createUser)\s*\(|\bGoogleSignin\.signIn\s*\(|\bASAuthorizationAppleIDProvider\b/]
];
const MAX_PER_KIND = 8;

const BIRTHDAY = /\b(?:birth_?(?:day|date|year)|date_?of_?birth|dob)\b|\bborn\?/i;
// Wording that tells a child which answer to give. Looks inside quoted or on-screen text only.
const AGE_HINT =
  /["'`>][^"'`<]*\b(?:(?:must|have to|need to) be (?:at least |over )?1[3-8]\b|(?:are you|i am|i'm|i’m) (?:at least |over )?1[3-8]\b|1[3-8] (?:years old )?(?:or|and) (?:older|over)\b|1[3-8] years or older\b|over the age of 1[3-8]\b)/i;

const AI_CALL =
  /\bapi\.(?:openai|anthropic|together|mistral|groq|x|deepseek|cohere|perplexity)\.(?:com|ai|xyz)\b|\bopenrouter\.ai\/api\b|\bgenerativelanguage\.googleapis\.com\b|\bnew (?:OpenAI|Anthropic|GoogleGenAI|GoogleGenerativeAI|Together|Groq|Mistral)\s*\(|\bimport FoundationModels\b/;
const REPORTING = /\b(?:report|flag)(?:Reply|Message|Content|Response|Answer|Output|Image|Abuse|Post|Chat)\w*\s*\(|\/(?:api\/)?(?:report|flag)["'`]|["'`>](?:Report|Flag)(?: (?:this|a|an|message|reply|response|content|image|answer))*["'`<]/;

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
  const kinds = new Map<string, Place[]>(DATA_KINDS.map(([kind]) => [kind, []]));
  const asksBirthday: Place[] = [];
  const hintsAtAge: Place[] = [];
  const aiCalls: Place[] = [];
  const reporting: Place[] = [];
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
    let inBlockedPermissions = false; // Expo's list of permissions to leave out
    content.split(/\r?\n/).forEach((lineText, index) => {
      const text = lineText.trim();
      if (/^(\/\/|\/?\*|#|<!--)/.test(text)) {
        return;
      }
      if (/\bblockedPermissions\b/.test(text)) inBlockedPermissions = true;
      const removed = inBlockedPermissions || /tools:node="remove"/.test(text);
      if (text.includes("]")) inBlockedPermissions = false;
      const add = (list: Place[]) => list.push({ file, line: index + 1, text: text.slice(0, 160) });
      if (IOS_ENTITLEMENT.test(text)) add(iosEntitlement);
      if (ANDROID_DEPENDENCY.test(text)) add(androidDependency);
      if (!removed) {
        for (const [kind, pattern] of DATA_KINDS) {
          if (pattern.test(text)) add(kinds.get(kind)!);
        }
      }
      if (!isCode) return;
      if (BIRTHDAY.test(text)) add(asksBirthday);
      if (AGE_HINT.test(text)) add(hintsAtAge);
      if (AI_CALL.test(text) && !/\/audio\/(?:speech|transcriptions|translations)/.test(text)) add(aiCalls);
      if (REPORTING.test(text)) add(reporting);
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

  if (looksLikeMobileApp && hintsAtAge.length > 0) {
    found.push({
      ruleId: "APP_AGE_SCREEN_NEUTRAL",
      pattern: "Text that names a required age was found. On an age screen, it tells people which answer to give.",
      where: hintsAtAge.slice(0, MAX_PER_KIND),
      nextStep: "Open each place. Terms and privacy text can be fine, so only report it if people see it when they give their age."
    });
  }
  if (looksLikeMobileApp && aiCalls.length > 0 && reporting.length === 0) {
    found.push({
      ruleId: "PLAY_AI_CONTENT_REPORTING",
      pattern: "Calls to an AI service were found, and no report or flag action was.",
      where: aiCalls.slice(0, MAX_PER_KIND),
      nextStep: "If the app is on Google Play and shows AI replies or images, look for a way to report them inside the app."
    });
  }
  const advertisingId = kinds.get("advertising ID")!;
  if (looksLikeMobileApp && advertisingId.length > 0) {
    found.push({
      ruleId: "PLAY_FAMILIES_IDENTIFIERS",
      pattern: "The app can read the advertising ID.",
      where: advertisingId.slice(0, MAX_PER_KIND),
      nextStep: "Ask which age groups are ticked in Play Console. If any include children, check that it's never read for them or for people of unknown age."
    });
  }

  const childrenNext = [
    "Ask the user which age groups are ticked in Play Console, and whether children may like the app. If so, read MOBILE_APP_CHILDREN_V1 with get_check too.",
    "For each kind under dataTypes: does it start before the age answer, which age groups can reach it, and what turns it off? (COPPA_COLLECTION_BEFORE_CONSENT)",
    "List each outside service that gets people's text, voice or photos, and look up the age clause in its current terms. (APP_PROVIDER_AGE_TERMS)",
    "If there is an age screen, check that nothing is filled in and nothing hints at the right answer. (APP_AGE_SCREEN_NEUTRAL)"
  ];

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
    "Permissions and IDs that installed packages add by themselves. The release build's merged AndroidManifest.xml shows them.",
    "The app's server, if it lives in another folder. Run this on that folder too and look for logs that keep what people say.",
    "Store listing images and text, which Google compares with the age groups. Ask the user for them.",
    "Age laws beyond the ones in these two sheets."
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
    dataTypes: DATA_KINDS.map(([kind]) => ({ kind, where: kinds.get(kind)!.slice(0, MAX_PER_KIND), more: Math.max(0, kinds.get(kind)!.length - MAX_PER_KIND) })).filter(
      (entry) => entry.where.length > 0
    ),
    ageScreen: { asksBirthday: asksBirthday.slice(0, MAX_PER_KIND), hintsAtAge: hintsAtAge.slice(0, MAX_PER_KIND) },
    aiContent: { calls: aiCalls.slice(0, MAX_PER_KIND), reporting: reporting.slice(0, MAX_PER_KIND) },
    patterns: found.filter((entry) => !config.skipRules.includes(entry.ruleId)),
    reviewNext: [...reviewNext, ...childrenNext],
    notChecked,
    skippedRules: config.skipRules
  };
}
