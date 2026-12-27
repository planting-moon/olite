# Olite Skill Sheet: Mobile App Age Signals (California)
**Skill ID:** `MOBILE_AGE_SIGNALS_V1`
**Status:** Draft. See "Before release" at the bottom.
**Researched:** 2026-12-27
**Scope:** iOS and Android apps available to people in California. Main source: the Digital Age Assurance Act (AB 1043, Civil Code § 1798.500 and following), operative January 1, 2027. AB 1856 (2026) amends it. Its last Senate amendments removed browser providers and website operators from the Act, so a website on its own is out of scope. They also apply the rules for developers who have received a signal across every platform of the same app, including its website.
**Agent Philosophy:** Olite is a pre-flight check, not a lawyer. It reports a pattern it saw, passes along what the regulator or platform says in its own words, and suggests who should look. It never says an app "violates" or "complies with" a law, and never estimates someone's fines.

**Quotes:** every quote below is copied from a government or platform source. Lines marked *Summary* are our wording and must never be shown to a customer as a quote. The California quotes come from the Legislature's own committee analysis, which describes the law; they are not the statute text. Always name them as "California Legislature, committee analysis".

---

# Basic questions

1. "Can people in California download the app?" -> If no, stop.
2. "Does the app ask Apple or Google for an age range when it is launched?" -> If no, surface `CA_AGE_SIGNAL_REQUEST`.
3. "What does the app do differently for each age group?" -> The groups are under 13, 13 to 15, 16 to 17, and 18 and over.
4. "Is the app asking people it has no legal reason to ask?" -> See `CA_AGE_SIGNAL_COVERAGE`.
5. "Where does the age answer go after the app receives it?" -> Anything other than age-appropriate features is worth surfacing.

# What to look for in the code

| Look for | iOS | Android |
|---|---|---|
| Native call | `AgeRangeService`, `requestAgeRange` | `AgeSignalsManager`, `requestAgeSignalsAccess`, `checkAgeSignals` |
| Expo | `expo-age-range`, `requestAgeRangeAsync` | the same, plus `requestAgeSignalsAccessAsync` |
| Setup | entitlement `com.apple.developer.declared-age-range` | dependency `com.google.android.play:age-signals` |

Then trace the answer: who calls it and when, how long it is stored, and every place it is passed to (network calls, analytics, crash reports, ads).

**Cannot be seen in code:** store privacy forms, privacy policy, store age rating, Play Console settings, countries of sale. Ask for them, or list them as "not checked".

---

## Age Signal at Launch
* **Rule ID:** `CA_AGE_SIGNAL_REQUEST`
* **Priority:** High
* **Verbatim Quotes:**
  * California Legislature, committee analysis (item 4, citing § 1798.501(b)):
    > "Requires developers to request a signal with respect to a particular user from an operating system provider or a covered application store when the application is downloaded and launched."
  * California Legislature, committee analysis (item 6, citing § 1798.502(b)), on existing apps:
    > "Requires a developer, if the application is updated on or after January 1, 2026, or downloaded before January 1, 2027, to request a signal from a covered application store with respect to a user of the device before July 1, 2027."
  * Apple:
    > "Developers who distribute apps in California can use the Declared Age Range API to obtain a user's age category."
  * Google, for California:
    > "[Starting January 2027] The Play Age Signals API returns age range information for users on a mandatory basis."
* **Primary Sources:** [Assembly Privacy Committee analysis of AB 1856](https://apcp.assembly.ca.gov/system/files/2026-04/ab-1856-wicks-apcp-analysis.pdf), [Apple age assurance](https://developer.apple.com/support/age-assurance/), [Google regional protections](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections)
* **When Olite Surfaces This:**
  * No age range call was found in the app.
  * The call only runs on a settings page, after sign-up, or on one platform.
  * The iOS call was found but the entitlement was not.
* **Do not surface:** an app that asks and gets no answer. Older phones, older accounts and people who decline can all return nothing.

---

## Who Gets Asked
* **Rule ID:** `CA_AGE_SIGNAL_COVERAGE`
* **Priority:** Medium-High
* **Summary:** Apps often use the phone's region setting to decide who to ask. That can skip people who are in California with a phone set to another country.
* **Verbatim Quotes:**
  * California Legislature, final concurrence analysis of AB 1856 (Senate amendment 3):
    > "Prohibit a person from requesting an age signal if the person is not required to do so under the Act."
  * Apple:
    > "The API requires iOS, iPadOS, or macOS 27.3 or later."
  * Google, on `VERIFICATION_REQUIRED`:
    > "To obtain an age signal from Google Play in these regions, ask the user to visit the Play Store to resolve their status."
* **Primary Sources:** [Final concurrence analysis of AB 1856](https://billtexts.s3.amazonaws.com/ca/ca-analysishttps-leginfo-legislature-ca-gov-faces-billAnalysisClient-xhtml-bill-id-202520260AB1856-ca-analysis-405548.pdf), [Apple age assurance](https://developer.apple.com/support/age-assurance/), [Google: request age signals](https://developer.android.com/google/play/age-signals/request-age-signals)
* **When Olite Surfaces This:**
  * The region setting is the only thing deciding who is asked.
  * "No answer" is saved for a long time even though the person was never asked, for example because the phone's software was too old.
  * `VERIFICATION_REQUIRED` is handled the same as "declined".
* **Ask, don't surface:** the app asks everyone, everywhere. Other states and countries have their own age rules, so ask which one is the reason.
* **Case study:** FreeSurf Invoices 1.1 had all three patterns before release. Changed in `mobile/lib/age.ts` on 2026-12-26.

---

## What the App Does Once It Knows
* **Rule ID:** `CA_AGE_ACTUAL_KNOWLEDGE`
* **Priority:** High
* **Summary:** Receiving the age range can bring other children's privacy rules into play, even for an app that isn't aimed at children.
* **Verbatim Quotes:**
  * California Legislature, committee analysis (comment 2):
    > "Developers who receive signals are deemed to have actual knowledge of the user's age range and must treat the signal as the primary indicator of age, unless they have clear and convincing internal information showing the signal is inaccurate."
  * Federal COPPA Rule, 16 CFR § 312.5(a)(1):
    > "An operator is required to obtain verifiable parental consent before any collection, use, or disclosure of personal information"
  * Federal COPPA Rule, 16 CFR § 312.2, one of the things that counts as personal information:
    > "A persistent identifier that can be used to recognize a user over time and across different websites or online services."
  * California Attorney General, on selling data:
    > "For children under the age of 13, that opt-in must come from the child's parent or guardian."
* **Primary Sources:** [Assembly Privacy Committee analysis of AB 1856](https://apcp.assembly.ca.gov/system/files/2026-04/ab-1856-wicks-apcp-analysis.pdf), [16 CFR § 312.5](https://www.law.cornell.edu/cfr/text/16/312.5), [16 CFR § 312.2](https://www.law.cornell.edu/cfr/text/16/312.2), [California Attorney General, CCPA](https://oag.ca.gov/privacy/ccpa)
* **When Olite Surfaces This:**
  * The app asks for the age range, does nothing with it, and collects accounts, analytics, ad identifiers or location.
  * An "under 13" answer still leads to account creation or a newsletter, with no parental consent step found.
  * Analytics, ads or crash reporting start before the age answer arrives.
* **Case study:** FreeSurf Invoices 1.1 started crash reporting (Sentry) at launch, before the answer. Changed in `mobile/App.tsx` on 2026-12-26 to start only after it.

---

## Using the Age Answer for Something Else
* **Rule ID:** `AGE_SIGNAL_MISUSE`
* **Priority:** High
* **Verbatim Quotes:**
  * Google, Play Age Signals terms:
    > "You may only use information from the Play Age Signals API to provide age-appropriate content and experiences in compliance with laws. You may not use the Play Age Signals API for any other purpose including, but not limited to, advertising, marketing, user profiling, or analytics."
  * Google, same terms, on what can happen:
    > "Use of the Play Age Signals API for a prohibited purpose may result in termination of your API access and suspension or takedown of your apps from Google Play."
  * California Legislature, committee analysis (item 4d, citing § 1798.501(b)):
    > "Prohibits a developer that receives an age signal from requesting more information from an operating system provider or a covered application store than the minimum amount of information necessary to comply with the Act, and from sharing the signal with a third party not required by the Act."
* **Primary Sources:** [Google Play Age Signals terms](https://developer.android.com/google/play/age-signals/overview#terms-service), [Assembly Privacy Committee analysis of AB 1856](https://apcp.assembly.ca.gov/system/files/2026-04/ab-1856-wicks-apcp-analysis.pdf)
* **How we read Google's terms (Summary, not Google's words):** The line is about where the answer goes. Turning ads, tracking or a newsletter **off** for a minor looks like an age-appropriate experience. Passing the age **to** an ad network, analytics tool or marketing list looks like the prohibited use, even if the goal is to protect minors. Google's terms don't spell out the first case, so suggest a human check it.
* **When Olite Surfaces This:**
  * The age range is added to an ad request, analytics event, crash report tag or marketing profile.
  * The age range is sent to another company.
  * The age range is used to choose what to sell or advertise to adults.
* **Ask, don't surface:** the age range is stored on the company's own server. Ask why it is needed there.

---

## Store Forms and Privacy Policy
* **Rule ID:** `AGE_SIGNAL_DISCLOSURE_MATCH`
* **Priority:** Medium
* **Verbatim Quotes:**
  * Apple:
    > "Developers are responsible for their own age restrictions."
  * Google:
    > "You're responsible for making sure your app complies with all applicable regional regulations and Google Play policies."
* **Primary Sources:** [Apple age assurance](https://developer.apple.com/support/age-assurance/), [Google regional protections](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections)
* **When Olite Surfaces This:**
  * The policy says the company doesn't know its users' ages, but the app asks for an age range.
  * The policy says a tool is off for children, but the code starts it before the age is known.

---

# How to word a finding

> **Pattern detected:** `Sentry.init` runs at app start (`App.tsx:8`). The age range is requested later (`App.tsx:93`).
> **What the source says:** "[verbatim quote]" (source name, link)
> **Why it may matter:** crash data could be collected before the app knows whether someone is under 13.
> **Suggested next step:** start it after the age answer, or review with your legal counsel.
> **Actions:** Resolve · Dismiss · Send to legal counsel

End every report with **Not checked** (what we couldn't see) and "Informational rule check only. Not legal advice."

Words to avoid: violates, illegal, compliant, non-compliant, guaranteed, you must, you will be fined.

---

# Before release

- [ ] Add the exact statute text beside the committee quotes, copied by hand from [AB 1043](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1043) and [AB 1856](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856). The site blocks automated reading.
- [x] Check what the final AB 1856 changed. Done 2026-12-27 from the [final concurrence analysis](https://billtexts.s3.amazonaws.com/ca/ca-analysishttps-leginfo-legislature-ca-gov-faces-billAnalysisClient-xhtml-bill-id-202520260AB1856-ca-analysis-405548.pdf) (bill as amended August 21, 2026).
- [ ] Confirm on leginfo that AB 1856 was chaptered on September 10, 2026 (ch. 184). Only a third-party tracker says so. Also re-check the older quotes here, which come from the April 21 analysis, against the final text.
- [ ] Compare the two COPPA quotes with the current rule. The FTC amended it in 2025, and Cornell's copy shows no date.
- [ ] Test this sheet on FreeSurf Invoices and on an app with no age request.
- [ ] Have a lawyer read it before it is sold.
