# Olite Skill Sheet: Do the Policy, the Terms and the Code Agree?
**Skill ID:** `PRIVACY_CONSISTENCY_V1`
**Status:** Draft. See "Before release" at the bottom.
**Researched:** 2027-01-01
**Scope:** Websites and apps with a privacy policy, terms of use, or both. It compares what those pages say with each other and with the code. It doesn't decide which topics a policy needs: `check_privacy_policy` lists those.
**Agent Philosophy:** Olite is a pre-flight check, not a lawyer. It reports a mismatch it saw, passes along what the regulator or store says in its own words, and lets the user decide which side is right. It never says a policy "violates" or "complies with" a law.

**Quotes:** every quote below is copied from the source named beside it, read on 2027-01-01. Some are part of a longer sentence. Lines marked *Summary* are our wording and must never be shown to a customer as a quote. The FTC's site limits automated readers, so open its pages by hand before relying on exact wording.

---

# Basic questions

Ask the user first. The code can't answer these.

1. "Where are your privacy policy and terms kept, and does any app or older site have its own copy?" -> See `POLICY_ONE_COPY`.
2. "Which apps, sites and servers does this policy cover, and where is the code for each?" -> A policy often covers several projects. Code you weren't given goes under **Not checked**.
3. "Is anything in the policy planned but not built, or switched off?" -> See `POLICY_NAMES_UNUSED_SERVICE`.
4. "Which tools do you use outside the code, such as email, support, payments or hosting logs?" -> A search of the code won't find these.

# How to run this check

1. Read the whole policy and the whole terms. Don't rely on a search for keywords.
2. List every factual claim: services named, data collected, where it goes, how long it's kept, and every "never", "only" or "do not".
3. List what the code does, using the table below. Read the place each match is used before you count it.
4. Put the two lists side by side with the terms. Start with this table, one line per topic:

| Topic | Privacy policy says | Terms say | Code does | Match? |
|---|---|---|---|---|
| AI provider | | | | |
| Ads | | | | |
| Analytics and crash reports | | | | |
| Payments | | | | |
| Login and accounts | | | | |
| Permissions: location, camera, microphone, contacts | | | | |
| What is stored, and how long | | | | |
| Deleting an account or disconnecting a service | | | | |
| Age limits | | | | |

Use "Yes", "No" or "Can't tell from here" in the last column, with the file and line, or the sentence, for each side.

# What to look for in the code

| Topic | Places to look |
|---|---|
| Outside services | Dependencies in `package.json`, `Podfile`, `build.gradle` or `requirements.txt`, script tags, web addresses in network calls, names of environment variables and secrets |
| AI | API hosts and client libraries. Check which provider is called now, including fallbacks |
| Analytics, ads, crash reports | SDK setup calls, tracking pixels, ad IDs, and plugins in the app's config |
| Data stored | Database tables and migrations, file storage, browser storage, cookies, and logs that keep what people typed or said |
| Deletion and time limits | Account deletion, disconnect buttons, scheduled jobs, storage expiry rules |
| Links | Sign-up screens, footers, menus, emails and store listings that point to a policy or terms page |

Never print the value of a key or secret. Its name is enough.

---

## More Than One Copy
* **Rule ID:** `POLICY_ONE_COPY`
* **Priority:** High
* **Summary:** When an app keeps its own copy of the policy or terms, one gets updated and the other doesn't. People can end up agreeing to different versions depending on where they sign up.
* **When Olite Surfaces This:**
  * Two policy or terms pages cover the same product, in one project or across several.
  * The website's sign-up and the phone app link to different pages.
  * An old page still opens, on an old domain or hidden from search engines. Hidden isn't the same as retired.
* **Do not surface:** several addresses that forward to one page, or translations of the same version.
* **For the agent:** search every project for policy and terms files and for links to them. Open each live address and note the "last updated" date. Before suggesting that a copy be removed, list what it says that the main one doesn't, so nothing is lost. Move that wording first, then forward the old address.

---

## Policy and Terms Say Different Things
* **Rule ID:** `POLICY_TERMS_CONFLICT`
* **Priority:** High
* **Summary:** The policy and the terms are often written at different times. AI providers, ads, prices and age limits are common places for them to drift apart.
* **Verbatim Quotes:**
  * [Federal Trade Commission Act](https://www.law.cornell.edu/uscode/text/15/45), 15 U.S.C. § 45(a)(1):
    > "unfair or deceptive acts or practices in or affecting commerce, are hereby declared unlawful"
* **When Olite Surfaces This:**
  * One page says AI runs on the company's own servers, and the other names an outside AI provider.
  * One page says the product has ads, and the other says it has none.
  * They give different age limits, company names, contact addresses or refund terms.
* **Do not surface:** one page that has more detail than the other, when both can be true.
* **For the agent:** quote both sentences. Say which one the code supports, if it supports either.

---

## The Code Does Something the Policy Doesn't Mention
* **Rule ID:** `POLICY_MISSES_PRACTICE`
* **Priority:** High
* **Summary:** A new SDK, AI provider, permission or sign-up question gets added, and the policy stays the same.
* **Verbatim Quotes:**
  * [Apple, App Review Guidelines 5.1.1(i)](https://developer.apple.com/app-store/review/guidelines/), on what an app's policy must do:
    > "Identify what data, if any, the app/service collects, how it collects that data, and all uses of that data."
  * [California CCPA regulations](https://www.law.cornell.edu/regulations/california/11-CCR-7011), 11 CCR § 7011(a), for businesses the CCPA covers:
    > "provide consumers with a comprehensive description of a business's online and offline information practices"
* **When Olite Surfaces This:**
  * The code sends personal data to a service the policy neither names nor describes.
  * The code asks for a permission, such as location or microphone, that the policy doesn't mention.
  * A form or database table collects something new about people, and the policy has no matching line.
* **Ask, don't surface:** a service covered by a general description, such as "payment providers". Show the user the sentence and let them decide whether to name it.
* **Do not surface:** packages installed but never used, tools used only while developing, and features switched off for everyone.

---

## The Policy Describes Something That Isn't There
* **Rule ID:** `POLICY_NAMES_UNUSED_SERVICE`
* **Priority:** Medium
* **Summary:** Policies sometimes describe a tool that was planned, removed or copied in from a template. People then read about tracking or sharing that doesn't happen, or about an opt-out that doesn't exist.
* **When Olite Surfaces This:**
  * The policy names a service, and no project it covers uses it.
  * The policy offers a setting, such as an analytics opt-out, and the app has no such setting.
* **Ask, don't surface:** services that run outside the code, such as hosting analytics, a support inbox or a mailing list. Ask the user before calling one unused.
* **For the agent:** check every project the policy covers first. A match in one project is enough to keep the line, though it may need to say which product it means. Names can also appear in code that only looks for them, such as a scanner or a block list.

---

## Promises the Code Can Break
* **Rule ID:** `POLICY_PROMISE_CHECK`
* **Priority:** High
* **Summary:** Firm statements are the easiest to get wrong. Each "never", "only" or "within 7 days" needs something in the code or a provider's settings that makes it true.
* **Verbatim Quotes:**
  * [Federal Trade Commission, privacy and security](https://www.ftc.gov/business-guidance/privacy-security), on checking your own policy:
    > "reread your privacy policy to make sure you're honoring the promises you've pledged"
  * [Apple, App Review Guidelines 5.1.1(i)](https://developer.apple.com/app-store/review/guidelines/), on what an app's policy must do:
    > "Explain its data retention/deletion policies and describe how a user can revoke consent and/or request deletion of the user's data."
* **When Olite Surfaces This:**
  * The policy gives a time limit for deletion, and no job, expiry rule or written routine carries it out.
  * It says data stays on the device, and the code sends it somewhere.
  * It says nothing is stored, and logs or a database keep it.
  * It says disconnecting a service deletes the login, and the code only hides the connection.
* **Ask, don't surface:** promises that depend on a provider's settings or contract, such as "never used to train AI". Ask the user to confirm the setting, and link the provider's current terms.
* **For the agent:** for each promise, name the file and line that keeps it. If you can't find one, say "no code found for this", not "this is false".

---

## Store Privacy Forms
* **Rule ID:** `POLICY_STORE_FORMS`
* **Priority:** High
* **Summary:** An app's answers to Apple's and Google's privacy questions are a third version of the same story. They need the same check.
* **Verbatim Quotes:**
  * [Google Play, Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469):
    > "You alone are responsible for making complete and accurate declarations in your app’s store listing on Google Play."
  * [Google Play, Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469), on outside code:
    > "This includes data collected and handled through any third-party libraries or SDKs used in their apps."
  * [Apple, app privacy details](https://developer.apple.com/app-store/app-privacy-details/):
    > "You’re responsible for keeping your responses accurate and up to date."
* **When Olite Surfaces This:** the user shares their store answers, and those differ from the policy or the code.
* **Do not surface:** websites without an app, or answers you haven't seen. List the forms under **Not checked** instead.

---

## Fixing a Mismatch Safely
* **Rule ID:** `POLICY_FIX_SAFELY`
* **Priority:** Medium
* **Summary:** A mismatch shows that something is wrong, not which side. Sometimes the page is out of date, and sometimes the code is doing something it shouldn't.
* **Use this to:**
  * Ask the user which side is right before changing either one.
  * Show the old and new wording together, and wait for approval before anything goes live.
  * Change the "last updated" date, and the version number the sign-up screen records, if there is one.
  * Publish the corrected main page before removing or forwarding an old copy.
  * Ask whether people who already signed up need to be told. That can depend on the change and where they live, so it's a question for a lawyer.
  * Run this check again when a new service, permission or sign-up question is added.

---

# How to word a finding

> **Pattern detected:** the terms say AI runs on "our own servers" (`terms.html:119`). The privacy policy names an outside AI provider (`privacy.html:120`), and the code calls that provider (`api/transcribe.ts:14`).
> **What the source says:** "[verbatim quote]" (source name, link)
> **Why it may matter:** people are told two different things about where their recordings go.
> **Suggested next step:** confirm which one is right, then update the other. Suggested wording: "..."
> **Actions:** Resolve · Dismiss · Send to legal counsel

Start the report with the comparison table, then list findings by priority. Rules with no source quote are good housekeeping, so leave that line out for them.

End every report with **Not checked** (projects, provider settings, store forms and contracts you couldn't see) and "Informational rule check only. Not legal advice."

Words to avoid: violates, illegal, deceptive, compliant, non-compliant, guaranteed, you must.

---

# Before release

- [x] Read each quote at its source on 2027-01-01, except the FTC one, which came through a page reader.
- [ ] Compare the FTC quote with ftc.gov by hand.
- [ ] Add California's online privacy law (Business and Professions Code §§ 22575 to 22579). The state's site refused automated readers, so nothing is quoted from it yet.
- [ ] Add GDPR wording for EU visitors.
- [ ] Try it on a project we don't own and note false alarms.
- [ ] Have a lawyer read it.
