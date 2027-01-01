# Skill roadmap

Areas we plan to cover. This is a planning list, not a rule sheet: nothing here has been checked against its source yet, and agents don't receive it.

## How a skill gets built

1. Read the official source and copy its wording exactly, with a link under each quote.
2. Write what to look for in code, what not to flag, and what to ask the user about.
3. Try it on real apps and note false alarms and misses.
4. Add it to `mcp/src/sheets.ts`, give it a landing page, and publish a new npm version.

Stick to what the source says. Mark our own reading as ours.

## 1. App age signals: make it more robust

Current sheets: `MOBILE_APP_AGE_SIGNALS.md` and `MOBILE_APP_CHILDREN.md`.

- [x] Source wording for each age group: under 13, 13 to 15, 16 to 17, 18 and over, and no answer
- [x] What needs a parent's or the teen's own opt-in before it starts
- [x] Signs of data collection to search for: analytics, crash reports, ad SDKs, ad IDs, location, contacts, push tokens, accounts
- [x] For each one, the agent is asked: does it start before the age answer, and can it be turned off for one age group?
- [x] What to pause or switch off for each group, tied to a source
- [x] Tried on seven of our apps, 2026-12-29. Fixed: an app's own `getDeviceId()` was read as a phone serial number, and text to speech counted as AI chat. Known miss: a server kept in another folder has to be checked separately.
- [ ] Other states' app store age laws in detail (Texas, Alabama and Brazil have store quotes only)

## 2. Apple: App Store Connect and App Review

- [ ] Privacy labels: do the answers match what the code and SDKs collect?
- [ ] Privacy manifests and required reason APIs
- [ ] App Tracking Transparency: is permission asked before tracking?
- [ ] Permission messages: is each one present and specific?
- [ ] Account deletion inside the app
- [ ] Sign in with Apple and other login options
- [ ] In-app purchases, subscriptions and restore purchases
- [ ] Age rating answers, and the Kids category
- [ ] User-generated content: reporting, blocking and moderation
- [ ] Sharing personal data with third-party AI
- [ ] Copycat and template apps
- [ ] Metadata, screenshots, support link and privacy policy link
- [ ] Export compliance (encryption) and EU trader status
- [ ] Developer Program License Agreement in plain words

Sources to start from: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [App privacy details](https://developer.apple.com/app-store/app-privacy-details/), [Account deletion](https://developer.apple.com/support/offering-account-deletion-in-your-app/), [App Store Connect Help](https://developer.apple.com/help/app-store-connect/), [Agreements](https://developer.apple.com/support/terms/)

## 3. Google Play

- [ ] Data safety form: does it match the code and SDKs?
- [ ] Account deletion, in the app and on the web
- [ ] Sensitive permissions, such as location, photos, SMS and call logs
- [x] Target audience and Families policy (`MOBILE_APP_CHILDREN.md`)
- [ ] Content rating
- [ ] Payments and subscriptions
- [ ] Target API level
- [x] AI-generated content: the report button

Source to start from: [Google Play policy center](https://play.google/developer-content-policy/)

## 4. Ads and social posts

Current sheet: `SOCIAL_MEDIA_COMPLIANCE.md`.

- [ ] Compare the remaining FTC guide quotes with the FTC's pages by hand
- [ ] Compare the Pennsylvania and California quotes with the states' own sites
- [ ] AI ad laws in other states, starting with Hawaii's HB 2137
- [ ] TikTok, Meta and YouTube rules for paid partnerships and AI labels

## 5. Websites

- [x] Whether the privacy policy, terms and code agree (`PRIVACY_CONSISTENCY.md`, also for apps)
- [ ] Cookie scans in a real browser, to see banners and trackers that load with JavaScript
- [ ] Email and text message marketing consent
- [ ] Subscription sign-up and cancellation
- [ ] Accessibility checks that need a browser: contrast, keyboard use and focus
