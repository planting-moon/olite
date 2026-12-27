# Olite Skill Sheet: Social Media and Ad Disclosures (US)
**Skill ID:** `SOCIAL_NATIVE_V1`
**Status:** Draft. See "Before release" at the bottom.
**Researched:** 2026-12-27
**Scope:** Short videos, carousels, captions, influencer and affiliate posts, AI avatars, and pages a brand runs itself. US federal guidance, and AI ad laws in New York, California and Pennsylvania.
**Agent Philosophy:** Olite is a pre-flight check, not a lawyer. It reports a pattern it saw, passes along what the regulator says in its own words, and suggests who should look. It never says a post "violates" or "complies with" a law, and never estimates anyone's fines.

**Quotes:** quotes from 16 CFR and New York law were compared with those sources on 2026-12-27. California quotes were compared with GovBuddy's copy of the signed bill. Pennsylvania quotes come from two law firms' summaries, because the state's site blocks automated reading. Policy Statement quotes were compared with the Federal Register's copy of the same statement. Quotes from the FTC's guides (Native Advertising Guide, Disclosures 101, What People Are Asking, Reviews and Testimonials Q&A) were copied by hand, and the FTC's site blocks automated checking, so open the link before relying on exact wording.

---

# Basic questions

1. "Does the post promote a product?" -> If there is no mention, hint, link or pitch, see `FTC_NON_PROMOTIONAL_EXEMPTION` and stop.
2. "Who made it, and were they paid, given something, or connected to the brand?" -> If that isn't clear, ask.
3. "Can a viewer tell it's an ad before the pitch, from the video itself?" -> If no, look at the timing and placement rules.
4. "Is there an AI-generated person, voice or product image in it?" -> See `FTC_AI_TESTIMONIAL_TRUTH`, `NY_GBL_396B_SYNTHETIC_PERFORMER`, `CA_SB1050_SYNTHETIC_PERFORMER` and `PA_ACT99_SYNTHETIC_CONTENT`.

You are usually working from a script or caption. Say what you couldn't see, such as text size, how long a label stays up, and what is said out loud.

---

## Paid, Gifted or Connected
* **Rule ID:** `FTC_MATERIAL_CONNECTION`
* **Priority:** High
* **Summary:** This is the starting point. If someone was paid, got a free product, works for the brand or is family, viewers may want to know that before they trust the recommendation.
* **Verbatim Quotes:**
  * [16 CFR § 255.5(a)](https://www.law.cornell.edu/cfr/text/16/255.5):
    > "When there exists a connection between the endorser and the seller of the advertised product that might materially affect the weight or credibility of the endorsement, and that connection is not reasonably expected by the audience, such connection must be disclosed clearly and conspicuously."
  * [16 CFR § 255.5](https://www.law.cornell.edu/cfr/text/16/255.5), example 7, about a woodworker who was sent a free lathe:
    > "If a significant minority of viewers are likely unaware that the influencer received the lathe free of charge, the woodworker should clearly and conspicuously disclose receiving it for free"
* **When Olite Surfaces This:**
  * A post praises a product the creator was paid for or given, and nothing says so.
  * An employee or founder recommends their own product without saying who they are.
* **Ask, don't surface:** the post doesn't say whether the creator has a connection to the brand. Ask before flagging anything.

---

## Ads That Look Like Something Else
* **Rule ID:** `FTC_NATIVE_NET_IMPRESSION`
* **Priority:** High
* **Summary:** A storytelling page, meme page or skit can be a great ad. The question is whether an ordinary viewer can tell it is one. True claims don't settle that.
* **Verbatim Quotes:**
  * [FTC Policy Statement](https://www.ftc.gov/system/files/documents/public_statements/896923/151222deceptiveenforcement.pdf), conclusion:
    > "The Commission will find an advertisement deceptive if the ad misleads reasonable consumers as to its nature or source, including that a party other than the sponsoring advertiser is its source."
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "A basic truth-in-advertising principle is that it's deceptive to mislead consumers about the commercial nature of content. Advertisements or promotional messages are deceptive if they convey to consumers expressly or by implication that they're independent, impartial, or from a source other than the sponsoring advertiser – in other words, that they're something other than ads."
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "The FTC considers misleadingly formatted ads to be deceptive regardless of whether the underlying product claims that are conveyed to consumers are truthful."
* **When Olite Surfaces This:**
  * A brand runs a niche or entertainment page that doesn't name the brand, and the page pitches the brand's product.
  * A skit or "using this app" clip suggests the creator found the product on their own when they were paid.

---

## Deceptive Door Opener
* **Rule ID:** `FTC_MISLEADING_DOOR_OPENER`
* **Priority:** Medium-High
* **Summary:** The FTC says an ad should be identifiable as an ad before people arrive at the main advertising page. Its guide is about links people click. Olite looks for the same thing in videos: is the paid relationship disclosed before the viewer gets to the advertised product?
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), about what people see before they click:
    > "When a native ad appears on the main page of a publisher site or is republished in other media, it commonly consists of a headline, often combined with a thumbnail image and a short description, which, if clicked or tapped, leads to additional advertising content. Under FTC law, advertisers cannot use “deceptive door openers” to induce consumers to view advertising content. Thus, advertisers are responsible for ensuring that native ads are identifiable as advertising before consumers arrive at the main advertising page. In addition, no matter how consumers arrive at advertising content, it must not mislead them about its commercial nature."
  * [FTC Policy Statement](https://www.ftc.gov/system/files/documents/public_statements/896923/151222deceptiveenforcement.pdf), on telling people after they click:
    > "disclosures that subsequently inform consumers of a natively formatted ad's commercial nature after they have clicked on and arrived at another page will not cure any misleading impression created when the ad is presented in the stream of a publisher site."
  * [FTC Policy Statement](https://www.ftc.gov/system/files/documents/public_statements/896923/151222deceptiveenforcement.pdf), quoting its earlier Deception Policy Statement:
    > "when the first contact between the seller and a buyer occurs through a deceptive practice, the law may be violated, even if the truth is subsequently made known to the purchaser."
* **When Olite Surfaces This:**
  * The creator was paid or is connected to the brand, and that isn't disclosed before the product is presented.
  * A link, thumbnail or preview looks like ordinary content but opens an ad, and nothing says so before the click.
* **Do not surface:** a story or unrelated hook on its own. What matters is whether the relationship is disclosed before the product comes up.
* **Ask, don't surface:** you can't tell whether the creator was paid or is connected to the brand.

---

## Disclosure in the Video, Not Only the Caption
* **Rule ID:** `FTC_VIDEO_SAME_MEDIUM`
* **Priority:** High
* **Summary:** Many people never read the caption. If the recommendation is spoken and shown, the disclosure belongs in both places too.
* **Verbatim Quotes:**
  * [16 CFR § 255.0(f)](https://www.law.cornell.edu/cfr/text/16/255.0):
    > "if the representation is made through both visual and audible means, the disclosure should be made in the communication's visual and audible portions"
  * [FTC Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers):
    > "If making an endorsement in a video, the disclosure should be in the video and not just in the description uploaded with the video. Viewers are more likely to notice disclosures made in both audio and video. Some viewers may watch without sound and others may not notice superimposed words."
  * [FTC: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking), about TikTok:
    > "The text description on TikTok is in small print, it doesn't stand out, and it often doesn't contrast against the background of the video. Also, TikTok videos often have many competing elements. A disclosure in the text description is thus very unlikely to be clear and conspicuous. When content creators want viewers to read something, they superimpose much larger text over their videos."
* **When Olite Surfaces This:**
  * The video shows or hints at a product, and `#ad` is only in the caption.
  * A person or avatar recommends a product out loud, and the disclosure is only on-screen text.

---

## Creators Known for Non-Ad Content
* **Rule ID:** `FTC_CREATOR_CHANNEL`
* **Priority:** Medium-High
* **Summary:** Followers expect more of what a creator usually posts. When one video is a paid ad, viewers may need to know before they press play.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), example 16:
    > "Once consumers view the video, they are likely to identify it as an advertisement and understand that the sponsoring advertiser paid Gormella to promote and endorse its branded product. Nevertheless, before watching the video, consumers likely would not expect it to be advertising, given their experience with other videos she had posted. Thus, the video's commercial nature should be clearly and prominently disclosed before consumers view it."
* **When Olite Surfaces This:**
  * A paid video sits among a creator's usual posts, and nothing marks it before it plays.

---

## Easy to See
* **Rule ID:** `FTC_PROXIMITY_ABOVE_FOLD`
* **Priority:** Medium-High
* **Summary:** A disclosure works where people are already looking. Behind "more", in a pile of hashtags or on a profile page, most viewers miss it.
* **Verbatim Quotes:**
  * [16 CFR § 255.0](https://www.law.cornell.edu/cfr/text/16/255.0), example 9(ii):
    > "If the endorsement is visible without having to click on the link labeled “more,” but the disclosure is not visible without doing so, then the disclosure is not unavoidable and thus is not clear and conspicuous."
  * [16 CFR § 255.0](https://www.law.cornell.edu/cfr/text/16/255.0), example 9(i), about disclosing only on a profile page:
    > "The disclosure is not clear and conspicuous because people seeing their paid posts could easily miss the disclosure."
  * [FTC Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers):
    > "Disclosures are likely to be missed if they appear only on an ABOUT ME or profile page, at the end of posts or videos, or anywhere that requires a person to click MORE. Don't mix your disclosure into a group of hashtags or links."
  * [FTC: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking):
    > "When people view Instagram streams, longer descriptions are truncated, with only the first two or three lines displayed. To see the rest, you have to click 'more.' If an Instagram post makes an endorsement in the beginning of the description, any required disclosure should be presented without having to click 'more.'"
* **When Olite Surfaces This:**
  * The disclosure is at the end of a caption, among hashtags, in the first comment, or only in the bio.
  * A carousel has `#ad` on slide 1 but not on the slide that shows the product.

---

## Say It Before the Pitch
* **Rule ID:** `FTC_MULTIMEDIA_TIMING`
* **Priority:** Medium
* **Summary:** In a longer video, a disclosure works best just before the product comes up. After the pitch is late, and minutes earlier may be forgotten.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "With multimedia ads, disclosures generally should be made in the ad itself and shortly before consumers receive an advertising message. Delivering disclosures during or after an advertising message increases the risk consumers will miss the necessary disclosure. But making disclosures too early can be problematic, too... In those circumstances, disclosures should be delivered as close as possible to the advertising messages they cover."
* **When Olite Surfaces This:**
  * The spoken disclosure comes after the recommendation.
  * A long video discloses at the start, then pitches the product much later with no reminder.

---

## Plain Words
* **Rule ID:** `FTC_AMBIGUOUS_VOCABULARY`
* **Priority:** Medium-High
* **Summary:** `#sp`, `#collab` and a bare `#partner` make sense to marketers, not to everyone else. "Presented by" can also hide that the brand made the video itself.
* **Verbatim Quotes:**
  * [FTC Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers):
    > "Don't use vague or confusing terms like 'sp,' 'spon,' or 'collab,' or stand-alone terms like 'thanks' or 'ambassador,' and stay away from other abbreviations and shorthand when possible."
  * [FTC: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking):
    > "The use of '#ambassador' or 'partner' is ambiguous and confusing. '#XYZ_Ambassador' or '#XYZ_Partner' will likely be more understandable (where XYZ is a brand name)."
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "Furthermore, depending on the context, consumers reasonably may interpret other terms, such as 'Presented by [X],' 'Brought to You by [X],' 'Promoted by [X],' or 'Sponsored by [X]' to mean that a sponsoring advertiser funded or 'underwrote' but did not create or influence the content."
* **When Olite Surfaces This:**
  * `#partner`, `#collab`, `#sp`, `#spon`, `#gifted` or `#affiliate` stands alone, with no brand name or clear wording.
  * A company's own page says "Presented by [Company]" when the company made the content. "Created by [Company]" is clearer.

---

## Platform Labels Alone
* **Rule ID:** `FTC_PLATFORM_TOOL_INSUFFICIENT`
* **Priority:** Medium
* **Summary:** The "Paid partnership" switch on Instagram, TikTok or YouTube helps, but it can be small and easy to miss.
* **Verbatim Quotes:**
  * [16 CFR § 255.0](https://www.law.cornell.edu/cfr/text/16/255.0), example 9(iii), about relying only on a small built-in label:
    > "The disclosure is easy to miss and thus not clear and conspicuous."
  * [FTC Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers):
    > "Don't assume that a platform's disclosure tool is good enough, but consider using it in addition to your own, good disclosure."
  * [FTC: What People Are Asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking):
    > "The big-picture point is that the ultimate responsibility for clearly and conspicuously disclosing a material connection rests with the influencer and the brand – not the platform. To be on the safe side, it's always best to add your own disclosure even if a platform offers its own disclosure tool."
* **When Olite Surfaces This:**
  * The platform's label is on, and neither the video nor the caption has its own disclosure.

---

## AI People and Made-Up Experience
* **Rule ID:** `FTC_AI_TESTIMONIAL_TRUTH`
* **Priority:** High
* **Summary:** The FTC doesn't ban AI presenters, and we found no FTC rule that says every one must be labeled. Its rules look at what the AI person claims and whether viewers would take them for a real customer. Paid partnership rules can apply to AI influencers too.
* **Verbatim Quotes:**
  * [16 CFR § 465.2(a)](https://www.law.cornell.edu/cfr/text/16/465.2), on testimonials a business creates that misrepresent:
    > "That the reviewer or testimonialist used or otherwise had experience with the product, service, or business that is the subject of the review or testimonial"
  * [16 CFR § 255.1(c)](https://www.law.cornell.edu/cfr/text/16/255.1):
    > "When the advertisement represents that the endorser uses the endorsed product, the endorser must have been a bona fide user of it at the time the endorsement was given."
  * [16 CFR § 255.2(c)](https://www.law.cornell.edu/cfr/text/16/255.2), on people presented as real customers:
    > "Advertisements presenting endorsements by what are represented, expressly or by implication, to be “actual consumers” should utilize actual consumers in both the audio and video, or clearly and conspicuously disclose that the persons in such advertisements are not actual consumers of the advertised product."
  * [16 CFR § 255.0(b)](https://www.law.cornell.edu/cfr/text/16/255.0), on who counts as an endorser:
    > "The party whose opinions, beliefs, findings, or experience the message appears to reflect will be called the “endorser” and could be or appear to be an individual, group, or institution."
  * [FTC notice on its 2024 reviews rule](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials), on why it narrowed an early draft:
    > "the provision could be interpreted to prohibit other potentially non-deceptive speech, such as the use of virtual influencers."
  * [FTC Disclosures 101](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers):
    > "You can't talk about your experience with a product you haven't tried."
  * [FTC Reviews and Testimonials Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers):
    > "The rule has no blanket prohibition on the use of AI-generated avatars in marketing. As discussed in our Federal Register notice, Section 465.2 of the rule is drafted specifically so as to not prohibit companies from using virtual influencers... That would be prohibited under the rule only if the underlying testimonials were fake or false. The use of avatars could also be deceptive in violation of the FTC Act. See, e.g., Endorsement Guides 16 C.F.R 255.1(g) and 255.2(c)."
* **When Olite Surfaces This:**
  * An AI-generated person makes a first-hand claim, like "I saved $400 with this app".
  * An AI-generated person is presented as a real customer, and nothing says they aren't one.
  * An AI influencer promotes the brand that runs or pays for it, and the connection isn't disclosed.
  * A script has a creator describe results with a product they haven't used.
* **Do not surface:** an AI presenter who describes the product without claiming to have used it, under this rule. Check the state rules below as well.

---

## AI Performers in New York Ads
* **Rule ID:** `NY_GBL_396B_SYNTHETIC_PERFORMER`
* **Priority:** High
* **Summary:** New York has its own law for ads with AI-generated people who aren't recognizable as anyone real. It took effect on June 9, 2026.
* **Verbatim Quotes:**
  * [NY General Business Law § 396-b](https://www.nysenate.gov/legislation/laws/GBS/396-B):
    > "shall conspicuously disclose in such advertisement that a synthetic performer is in such advertisement"
  * [NY General Business Law § 396-b(1)(c)](https://www.nysenate.gov/legislation/laws/GBS/396-B), on what a synthetic performer is:
    > "a digitally created asset created, reproduced, or modified by computer, using generative artificial intelligence or a software algorithm, that is intended to create the impression that the asset is engaging in an audiovisual and/or visual performance of a human performer who is not recognizable as any identifiable natural performer."
  * [NY General Business Law § 396-b(7)](https://www.nysenate.gov/legislation/laws/GBS/396-B), on AI translation, which the law leaves out:
    > "Where the use of artificial intelligence solely involves the language translation of a human performer."
* **When Olite Surfaces This:**
  * A video ad that may be shown in New York uses an AI-generated person, with no clear on-screen label such as "AI-generated".
* **Do not surface:** audio-only ads, AI used only to translate a real person's speech, or promotion for films, shows and games where the AI performer is used the same way in the work itself.

---

## AI Performers in California Ads
* **Rule ID:** `CA_SB1050_SYNTHETIC_PERFORMER`
* **Priority:** High
* **Summary:** California's law (SB 1050) starts on January 1, 2027. It covers realistic AI people and AI voices, including a voiceover, when they play a prominent part in an ad.
* **Verbatim Quotes:**
  * [Business and Professions Code § 17610(b)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050):
    > "It is unlawful for any person to create and cause to be published in an advertising medium an advertisement that prominently includes a synthetic performer without a clear and conspicuous disclosure that the advertisement includes a synthetic performer."
  * [Business and Professions Code § 17610(c)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050), on what to say:
    > "A disclosure required by this section shall use wording substantially similar to “this performance features a synthetic performer” or “no human performer is depicted.”"
  * [Business and Professions Code § 17610(a)(5)(B)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050), one of the things that counts as prominent:
    > "Providing or voicing the on- or off-camera narration or commercial message."
  * [Business and Professions Code § 17610(a)(6)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050), on what a synthetic performer is:
    > "a digital figure, voice, or representation created in whole or in part using generative artificial intelligence that creates the realistic impression of the audio, audiovisual, or visual performance of a human performer who is not recognizable as any identifiable natural person."
  * [Business and Professions Code § 17610(a)(3)](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050), on what a clear disclosure is:
    > "a disclosure that is difficult to miss, easily understandable, and presented in a manner that a reasonable consumer would notice, read, and comprehend, taking into account the medium, format, and context in which the advertisement appears."
* **When Olite Surfaces This:**
  * An ad that may be shown in California has a realistic AI person demonstrating the product or giving the message, with no disclosure.
  * An ad uses a realistic AI voice for its narration, even with no AI person on screen, with no disclosure.
  * The only label is something short like `#AI`, which is far from the wording the law gives.
* **Do not surface:** AI used only to translate a real person or for accessibility, or ads for films, shows and games where the AI performer is used the same way in the work itself.
* **Ask, don't surface:** you can't tell whether the voice or person is AI, or whether the post promotes goods or services.

---

## AI Content in Pennsylvania Ads
* **Rule ID:** `PA_ACT99_SYNTHETIC_CONTENT`
* **Priority:** Medium-High
* **Summary:** Pennsylvania's law (Act 99 of 2026) took effect on December 21, 2026. It isn't limited to AI people. It asks whether AI content gives a false impression of the product.
* **Verbatim Quotes:**
  * [Pennsylvania Act 99 of 2026](https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0099.&SessInd=0&SessYr=2026&txtType=PDF), as quoted by the law firm [Davis+Gilbert](https://www.dglaw.com/pennsylvanias-ai-advertising-disclosure-law-takes-effect-december-21-2026/):
    > "in a manner that creates a false consumer perception about the nature, origin or authenticity of the goods or services being advertised"
  * [Pennsylvania Act 99 of 2026](https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0099.&SessInd=0&SessYr=2026&txtType=PDF), on what the disclosure says, as quoted by [Davis+Gilbert](https://www.dglaw.com/pennsylvanias-ai-advertising-disclosure-law-takes-effect-december-21-2026/):
    > "contains content that was modified or generated using artificial intelligence."
  * [Pennsylvania Act 99 of 2026](https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0099.&SessInd=0&SessYr=2026&txtType=PDF), on what synthetic content is, as quoted by the law firm [Ashurst Perkins Coie](https://www.ashurstperkinscoie.com/en/insights/pennsylvania-requires-disclosures-for-ads-whose-synthetic-content-creates-false-consumer-perceptions/):
    > "[i]nformation, including an image, video, audio clip or text, that has been significantly modified or generated by artificial intelligence."
  * [Pennsylvania Act 99 of 2026](https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?ActNum=0099.&SessInd=0&SessYr=2026&txtType=PDF), on when to show the disclosure, as quoted by [Ashurst Perkins Coie](https://www.ashurstperkinscoie.com/en/insights/pennsylvania-requires-disclosures-for-ads-whose-synthetic-content-creates-false-consumer-perceptions/):
    > "[d]isplayed in the first instance whenever the synthetic content is presented to the consumer"
* **When Olite Surfaces This:**
  * AI images or video show a product doing or looking like something it may not, with no disclosure when that content first appears.
* **Do not surface:** text-only content, parody, satire, commentary or criticism, or content that is clearly fictional. Law firm summaries say the act leaves these out.
* **Ask, don't surface:** you can't tell whether the AI content matches the real product. The act doesn't define "false consumer perception".

---

## Zooming In on a Product
* **Rule ID:** `FTC_IMPLIED_ENDORSEMENT`
* **Priority:** Medium
* **Summary:** A product sitting in the background is one thing. A close-up of its label during a how-to can read as a recommendation, even in silence.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), example 13:
    > "In this particular situation, consumers would likely interpret the use of the branded stain product to be the expert recommendation and opinion of the expert builder host or the show's writers, rather than a paid inclusion. In that case, a clear and prominent disclosure of the video's commercial nature is necessary before consumers play it."
* **When Olite Surfaces This:**
  * A tutorial spotlights or zooms in on a paid product, and nothing says it was paid for.

---

## One Paid Slide
* **Rule ID:** `FTC_PAID_SLIDE`
* **Priority:** Medium-High
* **Summary:** In a "top 5" carousel, one paid spot can look like an honest pick unless that slide says so.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), example 5:
    > "There is no need to disclose to consumers on the Fitness Life main page that the article is accompanied by advertising. However, because the photo appears to be part of the article rather than an advertisement, a clear and prominent disclosure of the photo's paid nature on the click-into page is likely necessary."
* **When Olite Surfaces This:**
  * A carousel or list mixes honest picks with a paid one, and the paid slide has no label of its own.

---

## Lists That Mix Ads and Free Listings
* **Rule ID:** `FTC_MIXED_LISTS`
* **Priority:** Medium
* **Summary:** One label over a whole directory or "recommended" box doesn't tell people which entries paid to be there.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "If a grouping of content items contains a mix of advertising and non-advertising content, a single disclosure should not be used because consumers are not likely to know to which content items the disclosure relates. In those circumstances, native ads should be individually labeled to make clear which content items are ads."
* **When Olite Surfaces This:**
  * Sponsored and unpaid entries share one label, or the paid ones aren't marked individually.

---

## When a Post Is Shared
* **Rule ID:** `FTC_REPUBLISHED_ADS`
* **Priority:** Medium
* **Summary:** Posts travel. A label that only exists in the original feed can disappear when the video is shared, embedded or found in search.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "Advertisers should maintain disclosures when native ads are republished by others in non-paid search results, social media, email, or other media. In non-paid search results, consumers are more likely to notice a disclosure if it's placed at the beginning of the title tag for a native ad's search listing."
* **When Olite Surfaces This:**
  * The only disclosure is part of the platform or the original page, so a shared link or download loses it.

---

## Everyone Involved
* **Rule ID:** `FTC_SHARED_RESPONSIBILITY`
* **Priority:** Info
* **Summary:** It isn't only the brand. The FTC has also looked at agencies and affiliate networks that helped make an ad.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses):
    > "In appropriate circumstances, the FTC has taken action against other parties who helped create deceptive advertising content – for example, ad agencies and operators of affiliate advertising networks. Everyone who participates directly or indirectly in creating or presenting native ads should make sure that ads don't mislead consumers about their commercial nature."
* **When Olite Surfaces This:**
  * An agency or affiliate brief tells creators to leave out or hide a disclosure.

---

## Content That Isn't an Ad
* **Rule ID:** `FTC_NON_PROMOTIONAL_EXEMPTION`
* **Priority:** Info
* **Summary:** Not everything a brand posts is an ad. A history video that never mentions a product may not need a label, and checking for this avoids false alarms.
* **Verbatim Quotes:**
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), example 2:
    > "Although Winged Mercury's sponsorship of the article is a form of advertising, the article itself is not, as it does not promote any of Winged Mercury's products. It only contains images of places where readers – including potential Winged Mercury customers – might like to visit. Thus, the article does not need to be identifiable as an ad before or after consumers click into it."
  * [FTC Native Advertising Guide](https://www.ftc.gov/business-guidance/resources/native-advertising-guide-businesses), example 10:
    > "Even though consumers may not realize that the sponsored advertisers paid for their branded products to appear, disclosure of this paid product placement is not necessary to prevent consumer deception because whether the branded products appear in the game because of payment by the sponsoring advertiser or because of the video game developer's creative judgment is not likely to be material to consumers."
* **Do not surface:** pure entertainment or education with no mention, hint, link or pitch for a product in the video or the caption, or a product that only appears in the background.

---

# How to word a finding

> **Pattern detected:** the script recommends the app at 0:12, and `#ad` appears only in the caption.
> **What the source says:** "[verbatim quote]" (source name, link)
> **Why it may matter:** people watching without opening the caption may not know it was paid for.
> **Suggested next step:** add a disclosure on screen and in the audio before 0:12, or review with your legal counsel.

End every report with **Not checked** (what we couldn't see) and "Informational rule check only. Not legal advice."

Words to avoid: violates, illegal, compliant, non-compliant, guaranteed, you must, you will be fined.

---

# Before release

- [ ] Compare the FTC guide quotes with the FTC's pages by hand. Done so far: the door opener quote (2026-12-27). Six of them were credited to the Enforcement Policy Statement until 2026-12-27, but they aren't in it. They are now credited to the Native Advertising Guide.
- [ ] Compare the Pennsylvania and California quotes with the states' own sites by hand.
- [ ] Check whether Hawaii's HB 2137 was signed, and whether it still covers AI performers in ads.
- [ ] Have a lawyer read it before it is sold.
