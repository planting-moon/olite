# Olite Skill Sheet: Mobile Apps Children May Use
**Skill ID:** `MOBILE_APP_CHILDREN_V1`
**Status:** Draft. See "Before release" at the bottom.
**Researched:** 2026-12-29
**Scope:** iOS and Android apps that children use, or that look like they might. Main sources: Google Play's Families policies and the US children's privacy rule (COPPA, 16 CFR Part 312). Rules that start with `PLAY_` are for Google Play only. Apple's Kids category isn't covered yet.
**Agent Philosophy:** Olite is a pre-flight check, not a lawyer. It reports a pattern it saw, passes along what the regulator or platform says in its own words, and suggests who should look. It never says an app "violates" or "complies with" a law or policy, and never predicts a store's decision.

**Quotes:** every quote below is copied from the source named beside it, and was last compared with that source on 2026-12-29. Lines marked *Summary* are our wording and must never be shown to a customer as a quote. The COPPA quotes were read from Cornell's copy of the rule.

---

# Basic questions

Ask the user first. The code can't answer these.

1. "Which age groups are ticked under Target audience and content in Play Console?" -> Then see `PLAY_TARGET_AUDIENCE_MATCH`.
2. "Who is the app really for, and could children like it anyway?" -> See `COPPA_DIRECTED_TO_CHILDREN`.
3. "Does the app ask for an age, and what changes after the answer?" -> See `APP_AGE_SCREEN_NEUTRAL`.
4. "Has a store already sent a rejection?" -> Read the message closely. Note whether it asks for a change to the **store listing**, the **age groups** or the **app**. They are different fixes.

# Three ways to answer a target audience rejection

Based on the options Google lists. The user decides which one is true for their app.

| The app is for | Age groups | Store listing | App |
|---|---|---|---|
| Children only | Only groups under 13 | Can appeal to children | All Families rules, for everyone |
| Everyone, children included | Children's groups and older ones | Remove excessive elements that appeal mainly to children | Neutral age screen where needed, and Families rules for children and people of unknown age |
| Older people only | Only 13 and over, or 18 and over | Remove elements that appeal mainly to children | Check that the app itself doesn't look made for children |

# What to hold for each group

Questions to ask of the code, not a statement of what the law requires.

| Group | Hold until | Rules |
|---|---|---|
| Not asked yet | Nothing personal is collected or sent before the age answer | `COPPA_DIRECTED_TO_CHILDREN`, `COPPA_COLLECTION_BEFORE_CONSENT` |
| Under 13 | A parent agrees, or the feature stays off. Look at accounts, chat, microphone, camera, location, contacts, push tokens, device IDs, analytics and ads | `COPPA_COLLECTION_BEFORE_CONSENT`, `COPPA_THIRD_PARTY_CONSENT`, `PLAY_FAMILIES_IDENTIFIERS` |
| 13 and over | Check the age terms of each outside service, which can be higher in some countries | `APP_PROVIDER_AGE_TERMS` |
| Won't say | Treat like the youngest group for ads and identifiers | `PLAY_FAMILIES_IDENTIFIERS`, `PLAY_FAMILIES_ADS` |

---

## Target Audience Doesn't Match the App
* **Rule ID:** `PLAY_TARGET_AUDIENCE_MATCH`
* **Priority:** High
* **Summary:** Google compares the age groups you tick with how the store listing and the app look. Cartoon art on an app marked for older users is a common mismatch.
* **Verbatim Quotes:**
  * [Google Play, target audience settings](https://support.google.com/googleplay/android-developer/answer/9867159):
    > "If your app is not primarily designed for children under 13 but your listing contains marketing elements that suggest otherwise (such as youthful animation or young characters in the graphic assets), Google Play may reject your app."
  * [The same page](https://support.google.com/googleplay/android-developer/answer/9867159), first option after a rejection:
    > "Remove any marketing elements in your store listing that may appeal to children, including those that have been identified by our review team."
  * [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335), on the app itself:
    > "Regardless of what you identify in the Google Play Console, if you choose to include imagery and terminology in your app that could be considered targeting children, this may impact Google Play's assessment of your declared target audience."
* **When Olite Surfaces This:**
  * The user says only older groups are ticked, and the icon, screenshots or feature graphic show cartoon animals, toys or young characters.
  * The listing text uses words like "kids", "fun for all ages" or "learn your ABCs", and no children's group is ticked.
  * Children's groups are ticked, and the app has no age screen and collects data from everyone.
* **Ask, don't surface:** drawings inside an app that also has children's age groups ticked. Cartoons aren't banned, so don't tell anyone to delete them.
* **For the agent:** look at the listing images and text the user gives you, or in folders such as `fastlane/metadata` and `store`. Name each element and say who it seems to speak to.

---

## Is It a Children's App Under US Law?
* **Rule ID:** `COPPA_DIRECTED_TO_CHILDREN`
* **Priority:** High
* **Summary:** COPPA looks at the whole app, and animated characters are one factor among many. An app that children like, but that isn't mainly for them, can count as "mixed audience". Those can ask for age first and treat only under 13s as children.
* **Verbatim Quotes:**
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), 16 CFR § 312.2, on what is considered:
    > "its subject matter, visual content, use of animated characters or child-oriented activities and incentives, music or other audio content, age of models, presence of child celebrities or celebrities who appeal to children, language or other characteristics of the website or online service"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), 16 CFR § 312.2, on mixed audience apps:
    > "does not collect personal information from any visitor, other than for the limited purposes set forth in § 312.5(c), prior to collecting age information or using another means that is reasonably calculated, in light of available technology, to determine whether the visitor is a child."
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), same definition:
    > "A mixed audience website or online service shall not be deemed directed to children with regard to any visitor not identified as under 13."
* **When Olite Surfaces This:**
  * The app has several of these factors, and something personal is collected before any age question.
  * The app has an age question, and it comes after sign-up or after analytics start.
* **Ask, don't surface:** an app with one such factor. List what you saw and let the user or their lawyer weigh it.

---

## A Neutral Age Screen
* **Rule ID:** `APP_AGE_SCREEN_NEUTRAL`
* **Priority:** High
* **Summary:** The question should look the same to everyone, with nothing filled in and no hint about which answer unlocks more. "Are you 13 or older?" gives the answer away.
* **Verbatim Quotes:**
  * [Google Play, target audience settings](https://support.google.com/googleplay/android-developer/answer/9867159), an example that works:
    > "An example of this would be a system that asks users to freely enter their month, day, and year of birth."
  * [The same page](https://support.google.com/googleplay/android-developer/answer/9867159), and what doesn't:
    > "An incorrect setup of a neutral age screen would be presetting the birth date to the required age (for example, 13 years old) or indicating that a certain age is required to access areas of the app."
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), 16 CFR § 312.2:
    > "Any collection of age information, or other means of determining whether a visitor is a child, must be done in a neutral manner that does not default to a set age or encourage visitors to falsify age information."
* **When Olite Surfaces This:**
  * The screen says an age is needed, such as "You must be 13", or asks a yes or no question about being old enough.
  * The date picker opens on a date that is already old enough, or blocks younger dates.
  * After a young answer the app says why something is missing, or lets the person go back and pick another date.
* **Ask, don't surface:** a full birthday saved or sent to a server. Ask whether the age group alone would do.

---

## Collecting Before a Parent Agrees
* **Rule ID:** `COPPA_COLLECTION_BEFORE_CONSENT`
* **Priority:** High
* **Summary:** Personal information is broader than a name or an email. A child's voice recording and an ID that follows a device both count. There are narrow exceptions, so read them before counting on one.
* **Verbatim Quotes:**
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), 16 CFR § 312.5(a)(1):
    > "An operator is required to obtain verifiable parental consent before any collection, use, or disclosure of personal information from children"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), 16 CFR § 312.2, one kind of personal information:
    > "A photograph, video, or audio file where such file contains a child's image or voice;"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.2), same list, on device and network IDs:
    > "Such persistent identifier includes, but is not limited to, a customer number held in a cookie, an Internet Protocol (IP) address, a processor or device serial number, or unique device identifier;"
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), 16 CFR § 312.5(c)(7), an exception for IDs used only to run the app:
    > "Where an operator collects a persistent identifier and no other personal information and such identifier is used for the sole purpose of providing support for the internal operations of the website or online service."
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), 16 CFR § 312.5(c)(9), an exception for voice:
    > "Where an operator collects an audio file containing a child's voice, and no other personal information, for use in responding to a child's specific request and where the operator does not use such information for any other purpose, does not disclose it, and deletes it immediately after responding to the child's request."
* **When Olite Surfaces This:**
  * An under 13 answer still leads to an account, chat, voice recording, push token, contacts or location, with no parent step found.
  * The app creates its own install ID and sends it before the age answer.
  * Voice is sent to an outside speech or AI service and the app counts on the voice exception. That one says "does not disclose it".
* **A pattern that avoids the question:** for under 13s, leave the feature off and send nothing. Then check that nothing else runs in the background.

---

## Sharing a Child's Information
* **Rule ID:** `COPPA_THIRD_PARTY_CONSENT`
* **Priority:** High
* **Summary:** A parent can agree to your app using the information without agreeing that others get it. AI, analytics and ad companies can all be "others", depending on what they may do with the data.
* **Verbatim Quotes:**
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), 16 CFR § 312.5(a)(2):
    > "An operator must give the parent the option to consent to the collection and use of the child's personal information without consenting to disclosure of his or her personal information to third parties, unless such disclosure is integral to the website or online service."
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.5), the next sentence:
    > "An operator required to give the parent this option must obtain separate verifiable parental consent to such disclosure."
* **When Olite Surfaces This:**
  * One parent checkbox covers both the app's own use and sharing with other companies.
  * A child's text, voice or photos go to an AI provider, and the provider's terms allow training or product improvement.

---

## Device IDs Google Doesn't Want Sent
* **Rule ID:** `PLAY_FAMILIES_IDENTIFIERS`
* **Priority:** High
* **Summary:** Ad and analytics SDKs often read the advertising ID on their own. The merged Android manifest shows it, even when your own code doesn't.
* **Verbatim Quotes:**
  * [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335), for mixed audiences:
    > "Apps that target both children and older audiences must not transmit AAID, SIM Serial, Build Serial, BSSID, MAC, SSID, IMEI, and/or IMSI from children or users of unknown age."
  * [The same policy](https://support.google.com/googleplay/android-developer/answer/9893335), what counts as sensitive when it comes from children:
    > "Sensitive information from children includes, but is not limited to, authentication information, microphone and camera sensor data, device data, Android ID, and ad usage data."
  * [The same policy](https://support.google.com/googleplay/android-developer/answer/9893335), when the app is only for children:
    > "Apps that solely target children may not request location permission, or collect, use, and transmit precise location."
* **When Olite Surfaces This:**
  * The `AD_ID` permission or an advertising ID call is found, and children or people of unknown age can reach it.
  * An SDK that reads the advertising ID starts before the age answer.
* **For the agent:** ask for the release build's merged manifest, `android/app/build/intermediates/merged_manifest/release`. Check `AD_ID` there.

---

## SDKs and Ads Around Children
* **Rule ID:** `PLAY_FAMILIES_ADS`
* **Priority:** High
* **Summary:** Two different limits. SDKs that aren't approved for children's services stay behind the age screen. Ads for children, or for people whose age you don't know, come from Google's self-certified list and aren't personalized.
* **Verbatim Quotes:**
  * [Google Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335), on SDKs:
    > "Apps that target both children and older audiences must not implement APIs or SDKs that are not approved for use in child-directed services unless they are used behind a neutral age screen or implemented in a way that does not result in the collection of data from children."
  * [The same policy](https://support.google.com/googleplay/android-developer/answer/9893335), on features only some people get:
    > "Apps that target both children and older audiences must not require users to access app content through an API or SDK that is not approved for use in child-directed services."
  * [The same policy](https://support.google.com/googleplay/android-developer/answer/9893335), on ads:
    > "Only use Google Play Families Self-Certified Ads SDKs to display ads to those users;"
* **When Olite Surfaces This:**
  * An ad SDK starts for everyone, or before the age answer.
  * Everything in the app sits behind a login, chat or SDK that children can't use.
* **Ask, don't surface:** an SDK you can't place. Read its documentation for its own rules on children.

---

## An AI Chat Needs a Report Button
* **Rule ID:** `PLAY_AI_CONTENT_REPORTING`
* **Priority:** High
* **Summary:** This one applies to AI chat apps for any age. An email link opens another app, so it may not be what Google describes.
* **Verbatim Quotes:**
  * [Google Play, AI-generated content policy](https://support.google.com/googleplay/android-developer/answer/13985936):
    > "Apps that generate content using AI must contain in-app user reporting or flagging features that allow users to report or flag offensive content to developers without needing to exit the app."
  * [The same policy](https://support.google.com/googleplay/android-developer/answer/13985936), on using the reports:
    > "Developers should utilize user reports to inform content filtering and moderation in their apps."
  * [Google Play, about the policy](https://support.google.com/googleplay/android-developer/answer/14094294), one kind of app it covers:
    > "Text-to-text AI chatbot apps, in which the AI generated chatbot interaction is a central feature of the app."
* **When Olite Surfaces This:**
  * The app shows AI replies or images, and no report or flag action was found near them.
  * The only way to report is an email or website link.
  * Reports are sent, but nobody can say where they arrive.
* **Do not surface:** apps that only summarize documents or improve an existing feature. Google's page lists types of apps the policy isn't meant for.

---

## Your Providers Have Age Limits Too
* **Rule ID:** `APP_PROVIDER_AGE_TERMS`
* **Priority:** Medium-High
* **Summary:** An AI, login or payment service can set a minimum age in its own terms, and some follow the age for agreeing to data use in each country. An app set to 13 everywhere can miss that.
* **Verbatim Quotes:**
  * [Together AI terms](https://www.together.ai/terms-of-service), as one example of this kind of clause:
    > "you confirm that you are at least thirteen (13) years old and meet the minimum age of digital consent in your country."
* **When Olite Surfaces This:**
  * People's text, voice or photos go to an outside AI service, and no age limit for that feature was found.
  * The app uses one age for every country, and a provider's terms mention the user's country.
* **For the agent:** list each outside service the app sends data to, open its current terms, and quote the age clause with a link. Don't rely on memory. Terms change.

---

## Keeping a Child's Information
* **Rule ID:** `COPPA_RETENTION`
* **Priority:** Medium
* **Summary:** Old logs are easy to forget. A server that prints what people say can keep a child's words long after the chat ended.
* **Verbatim Quotes:**
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.10), 16 CFR § 312.10:
    > "Personal information collected online from a child may not be retained indefinitely."
  * [Federal COPPA Rule](https://www.law.cornell.edu/cfr/text/16/312.10), same section:
    > "At a minimum, the operator must establish, implement, and maintain a written data retention policy that sets forth the purposes for which children's personal information is collected, the business need for retaining such information, and a timeframe for deletion of such information."
* **When Olite Surfaces This:**
  * Server code logs message text, transcripts, emails or IDs.
  * Children's data is stored with no deletion date.

---

# How to word a finding

> **Pattern detected:** the age screen says "You must be 13 or older to chat" (`AgeGate.tsx:22`).
> **What the source says:** "[verbatim quote]" (source name, link)
> **Why it may matter:** it tells a child which answer to give.
> **Suggested next step:** ask for a birthday with nothing filled in, and don't mention a limit.
> **Actions:** Resolve · Dismiss · Send to legal counsel

End every report with **Not checked** (what we couldn't see) and "Informational rule check only. Not legal advice."

Words to avoid: violates, illegal, compliant, non-compliant, guaranteed, you must, you will be rejected.

---

# Before release

- [x] Compare every quote with its source. Done 2026-12-29.
- [x] Try it on a real rejected app: FreeSurf Slow English, 2026-12-29. It was missing an age screen and a report button, and its server logged transcripts.
- [ ] Compare the COPPA quotes with the eCFR by hand. It redirects automated readers.
- [ ] Add Apple's Kids category and age rating.
- [ ] Add Google's Families rules on social features.
- [ ] Have a lawyer read it.
