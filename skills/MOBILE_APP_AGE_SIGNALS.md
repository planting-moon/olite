# Olite Skill Sheet: Mobile App Age Signals (California)
**Skill ID:** `MOBILE_AGE_SIGNALS_V1`
**Status:** Draft. See "Before release" at the bottom.
**Researched:** 2026-12-27, other places added 2026-12-29
**Scope:** iOS and Android apps available to people in California. Main source: the Digital Age Assurance Act, Civil Code §§ 1798.500 to 1798.504, created by AB 1043 (2025) and amended by AB 1856 (Chapter 184, Statutes of 2026, approved September 10, 2026). Operative January 1, 2027. A website on its own is out of scope, but a website that shares accounts with the app is not: see `CA_AGE_ACTUAL_KNOWLEDGE`.
**Agent Philosophy:** Olite is a pre-flight check, not a lawyer. It reports a pattern it saw, passes along what the regulator or platform says in its own words, and suggests who should look. It never says an app "violates" or "complies with" a law, and never estimates someone's fines.

**Quotes:** every quote below is copied from the source named beside it, and was last compared with that source on 2026-12-27. Lines marked *Summary* are our wording and must never be shown to a customer as a quote. Quotes from the Civil Code are the text of AB 1856 as chaptered, read from [GovBuddy's copy](https://www.govbuddy.com/california/bills/ab-1856/). The [official text](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856) is on the Legislature's site, which blocks automated reading, so check there before relying on exact wording.

---

# Basic questions

1. "Can people in California download the app?" -> If no, stop.
2. "Does the app ask Apple or Google for an age range when it is launched?" -> If no, surface `CA_AGE_SIGNAL_REQUEST`.
3. "What does the app do differently for each age group?" -> The groups are under 13, 13 to 15, 16 to 17, and 18 and over.
4. "Is the app asking people it has no legal reason to ask?" -> See `CA_AGE_SIGNAL_COVERAGE`.
5. "Where does the age answer go after the app receives it?" -> Anything other than age-appropriate features is worth surfacing.

# Quick guide by age group

Questions to ask of the code, not a statement of what the law requires. The rules below have the source wording.

| Age answer | Hold back at first | What to check | Rule |
|---|---|---|---|
| Under 13 | Accounts, chat, voice, camera, location, contacts, push tokens, install IDs, analytics, crash reports and ads | Is anything collected before a parent agrees? Is there a version of the app that works without it? | `CA_AGE_ACTUAL_KNOWLEDGE`, and `COPPA_COLLECTION_BEFORE_CONSENT` in `MOBILE_APP_CHILDREN_V1` |
| 13 to 15 | Selling or sharing personal information, including through ad SDKs | Is there a clear opt-in from the teen before any of that starts? | `CA_AGE_ACTUAL_KNOWLEDGE` |
| 16 to 17 | Nothing automatic from this sheet | Does the app treat this group as adults by mistake? List the features that should differ, and check each provider's own age terms. | `CA_AGE_ACTUAL_KNOWLEDGE` |
| 18 and over | Nothing | Is the age answer used for anything else, such as ads or profiles? | `AGE_SIGNAL_MISUSE` |
| No answer | Tracking that would start by default | What does the app do by default? Could it ask for a birthday in a neutral way? | `CA_AGE_SIGNAL_REQUEST` |

For each item under `dataTypes` in the tool's report, write down three things: does it start before the age answer, which groups can reach it, and what turns it off.

# What to look for in the code

| Look for | iOS | Android |
|---|---|---|
| Native call | `AgeRangeService`, `requestAgeRange` | `AgeSignalsManager`, `requestAgeSignalsAccess`, `checkAgeSignals` |
| Expo | `expo-age-range`, `requestAgeRangeAsync` | the same, plus `requestAgeSignalsAccessAsync` |
| Setup | entitlement `com.apple.developer.declared-age-range` | dependency `com.google.android.play:age-signals` |

On Android the answer can be `SHARED`, `NOT_SHARED` or `VERIFICATION_REQUIRED`. Before iOS 26, the Expo package answers "18" without asking anyone, so check that the app doesn't treat that as an adult.

Then trace the answer: who calls it and when, how long it is stored, and every place it is passed to (network calls, analytics, crash reports, ads).

**Cannot be seen in code:** store privacy forms, privacy policy, store age rating, Play Console settings, countries of sale. Ask for them, or list them as "not checked".

---

## Age Signal at Launch
* **Rule ID:** `CA_AGE_SIGNAL_REQUEST`
* **Priority:** High
* **Summary:** This is the starting point. When someone downloads and opens an app, the app asks the phone or the app store for an age range. The answer is a group, like 13 to 15, and never a birthday.
* **Verbatim Quotes:**
  * [Civil Code § 1798.501(d)(1)(A)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856):
    > "A developer shall request a signal with respect to a particular user from an operating system provider or a covered application store when the application is downloaded onto, and launched from, a particular device."
  * [Civil Code § 1798.502(b)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), on apps people already have:
    > "If an application last updated with updates on or after January 1, 2026, was downloaded to a device before January 1, 2027, and a developer has not requested a signal with respect to the user of the device on which the application was downloaded, the developer shall request a signal from a covered application store or an operating system provider with respect to that user before July 1, 2027."
  * [Civil Code § 1798.504(h)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), on asking again:
    > "This title does not require a developer that is in compliance with this title to request an age signal at every account log in after the initial creation of an account."
  * [Apple](https://developer.apple.com/support/age-assurance/):
    > "Developers who distribute apps in California can use the Declared Age Range API to obtain a user's age category."
  * [Apple](https://developer.apple.com/support/age-assurance/), on which accounts share automatically:
    > "As of January 1, 2027, developers receive age categories automatically when requested for all Apple Accounts created on or after that date."
  * [Google](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections), for California:
    > "[Starting January 2027] The Play Age Signals API returns age range information for users on a mandatory basis."
* **When Olite Surfaces This:**
  * No age range call was found in the app.
  * The call only runs on a settings page, after sign-up, or on one platform.
  * The iOS call was found but the entitlement was not.
* **Do not surface:** an app that asks and gets no answer. Older phones, older accounts and people who decline can all return nothing. Not asking again at every sign-in isn't surfaced either.

---

## Who Gets Asked
* **Rule ID:** `CA_AGE_SIGNAL_COVERAGE`
* **Priority:** Medium-High
* **Summary:** Apps often use the phone's region setting to decide who to ask. That can skip people who are in California with a phone set to another country. The law also limits asking when it isn't required.
* **Verbatim Quotes:**
  * [Civil Code § 1798.501(e)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856):
    > "A person shall not request a signal with respect to a particular user from an operating system provider or a covered application store if not required to do so by this title or any other applicable law."
  * [Apple](https://developer.apple.com/support/age-assurance/), on letting the phone decide who is covered (`requiredRegulatoryFeatures`, iOS 26.4 and later):
    > "These values are based on the person's location and account settings, so your app doesn't need to maintain its own list of regions."
  * [Apple](https://developer.apple.com/support/age-assurance/), for California:
    > "The API requires iOS, iPadOS, or macOS 27.3 or later."
  * [Google](https://developer.android.com/google/play/age-signals/request-age-signals), on `VERIFICATION_REQUIRED`:
    > "To obtain an age signal from Google Play in these regions, ask the user to visit the Play Store to resolve their status."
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
* **Summary:** Receiving the age range can bring other children's privacy rules into play, even for an app that isn't aimed at children, and ignoring the answer doesn't avoid that. The app's own website counts when people use the same account there.
* **Verbatim Quotes:**
  * [Civil Code § 1798.501(d)(2)(A)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856):
    > "a developer that receives a signal pursuant to this title shall be deemed to have actual knowledge of the age range of the user to whom that signal pertains across both of the following even if the developer willfully disregards the signal"
  * [The first of those two](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), § 1798.501(d)(2)(A)(i):
    > "Any platform of an application, including an internet website owned, maintained, or controlled by a developer, through which the user may create an account for the platform accessed by that same application."
  * [Civil Code § 1798.501(d)(3)(B)(i)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), when the app knows better:
    > "If a developer has internal clear and convincing information that a user's age is different than the age indicated by a signal received pursuant to this title, the developer shall use that information as the primary indicator of the user's age"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), 16 CFR § 312.5(a)(1):
    > "An operator is required to obtain verifiable parental consent before any collection, use, or disclosure of personal information"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), 16 CFR § 312.2, one of the things that counts as personal information:
    > "A persistent identifier that can be used to recognize a user over time and across different websites or online services."
  * [California Attorney General](https://oag.ca.gov/privacy/ccpa), on selling data, under 16:
    > "Businesses can only sell the personal information of a child that they know to be under the age of 16 if they get affirmative authorization (“opt-in”) for the sale of the child’s personal information."
  * [California Attorney General](https://oag.ca.gov/privacy/ccpa), on who opts in, under 13:
    > "For children under the age of 13, that opt-in must come from the child’s parent or guardian."
  * [California Attorney General](https://oag.ca.gov/privacy/ccpa), and from 13 to 15:
    > "For children who are at least 13 years old but under the age of 16, the opt-in can come from the child."
* **When Olite Surfaces This:**
  * The app asks for the age range, does nothing with it, and collects accounts, analytics, ad identifiers or location.
  * An "under 13" answer still leads to account creation or a newsletter, with no parental consent step found.
  * Analytics, ads or crash reporting start before the age answer arrives.
  * The app already stores a birthday or a child profile that disagrees with the signal, and only the signal is used.
* **Case study:** FreeSurf Invoices 1.1 started crash reporting (Sentry) at launch, before the answer. Changed in `mobile/App.tsx` on 2026-12-26 to start only after it.

---

## Age Signals Outside California
* **Rule ID:** `US_AGE_SIGNAL_OTHER_PLACES`
* **Priority:** Medium-High
* **Summary:** California isn't the first. Texas is live in both stores, others have dates that keep moving, and some want a parent to approve a big change to the app. Read the two pages below again before you rely on a date.
* **Verbatim Quotes:**
  * [Apple](https://developer.apple.com/support/age-assurance/), for Texas:
    > "As of June 4, 2026, developers receive age categories automatically when requested for Apple Accounts created on or after that date."
  * [Google](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections), for Texas:
    > "Google Play verifies the ages of eligible users and the Play Age Signals API returns age range and significant change approval status signals for eligible users."
  * [Apple](https://developer.apple.com/support/age-assurance/), for Alabama:
    > "Alabama HB161 takes effect on January 1, 2027, but rule-making is pending and may impact compliance obligations. As a result, Apple is pausing rollout of its compliance solution at this time."
  * [Google](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections), for Brazil:
    > "[Starting January 2027] The Play Age Signals API returns age information for users, on a mandatory basis, in Brazil to help developers meet requirements under the Digital ECA."
  * [Apple](https://developer.apple.com/support/age-assurance/), on big changes to an app:
    > "You can use the Significant Change API to notify a child or teen to request parental consent and restrict access until consent is obtained."
* **When Olite Surfaces This:**
  * The app asks for an age range in California only, and is offered in Texas or Brazil.
  * The app reads the age range and ignores the change approval status that comes with it.
* **Ask, don't surface:** a missing date or state. On 2026-12-29 Apple listed Utah and Louisiana as "Coming soon", and Google's page didn't list them.

---

## Asking People to Change Their Age
* **Rule ID:** `CA_AGE_NO_CHANGE_PROMPT`
* **Priority:** Medium-High
* **Summary:** When a younger answer blocks a feature, it can be tempting to show a button that says "wrong age? update it here". The law speaks to that directly.
* **Verbatim Quotes:**
  * [Civil Code § 1798.501(d)(1)(B)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856):
    > "An entity subject to this title shall not prompt the user to change the user's age information."
* **When Olite Surfaces This:**
  * A blocked screen tells the person to update their age, or links to the phone's age settings.
  * The app offers a "that's not my age" button after a younger answer.
* **Ask, don't surface:** a help page that explains where the answer comes from without suggesting a change.

---

## Using the Age Answer for Something Else
* **Rule ID:** `AGE_SIGNAL_MISUSE`
* **Priority:** High
* **Summary:** An age range is useful to ad networks and analytics tools, which is why the law and Google both limit where it can go. A single line that adds it to a tracking event is easy to miss in a code review.
* **Verbatim Quotes:**
  * [Google](https://developer.android.com/google/play/age-signals/overview#terms-service), Play Age Signals terms:
    > "You may only use information from the Play Age Signals API to provide age-appropriate content and experiences in compliance with laws. You may not use the Play Age Signals API for any other purpose including, but not limited to, advertising, marketing, user profiling, or analytics."
  * [Google](https://developer.android.com/google/play/age-signals/overview#terms-service), same terms, on what can happen:
    > "Use of the Play Age Signals API for a prohibited purpose may result in termination of your API access and suspension or takedown of your apps from Google Play."
  * [Civil Code § 1798.501(d)(4)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), on what a developer that receives a signal may not do:
    > "Request more information from an operating system provider or covered application store than the minimum amount of information necessary to comply with this title."
  * [The same list](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856), second item:
    > "Share the signal with a third party for a purpose not required by this title."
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
* **Summary:** Policies are often written before the code changes. An app that now asks for an age range may still have a policy saying it doesn't know anyone's age.
* **Verbatim Quotes:**
  * [Apple](https://developer.apple.com/support/age-assurance/):
    > "Developers are responsible for their own age restrictions."
  * [Google](https://developer.android.com/distribute/age-appropriate-experiences/regional-protections):
    > "You're responsible for making sure your app complies with all applicable regional regulations and Google Play policies."
* **When Olite Surfaces This:**
  * The policy says the company doesn't know its users' ages, but the app asks for an age range.
  * The policy says a tool is off for children, but the code starts it before the age is known.

---

## Testing and Good Faith
* **Rule ID:** `CA_AGE_GOOD_FAITH`
* **Priority:** Info
* **Summary:** Signals can be wrong or missing. The law talks about developers who make a good faith effort, and Apple has a way to test different ages and places before release.
* **Verbatim Quotes:**
  * [Civil Code § 1798.503(c)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856):
    > "A developer that makes a good faith effort to comply with this title, taking into consideration available technology and any reasonable technical limitations or outages, shall not be liable for an erroneous signal indicating a user's age range or any conduct by an operating system that sent a signal indicating a user's age range."
  * [Apple](https://developer.apple.com/support/age-assurance/), on testing:
    > "Starting in iOS 26.2 and iPadOS 26.2, you can use the Sandbox environment to test how your app responds to various age range scenarios, location-based restrictions, approval state changes, and consent revocation."
* **Use this to:** keep a short record of what was tested, on which system versions, and what the app does when no answer comes back.
* **For the agent:** never tell anyone that they are protected.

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

- [x] Use the statute text. Done 2026-12-27 from GovBuddy's copy of the chaptered bill.
- [ ] Compare the Civil Code quotes by hand with [the official text](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856). The site blocks automated reading.
- [ ] Compare the two COPPA quotes with the current rule. The FTC amended it in 2025, and Cornell's copy shows no date.
- [ ] Test this sheet on FreeSurf Invoices and on an app with no age request.
- [ ] Have a lawyer read it before it is sold.
