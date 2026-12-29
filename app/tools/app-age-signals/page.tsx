import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { PageToc } from "@/app/components/page-toc";
import { SheetRules, ruleToc } from "@/app/components/sheet-rules";
import { sheets } from "@/mcp/src/sheets";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/tools/app-age-signals",
  title: "Free Age Verification Law Checker for Mobile Apps",
  description:
    "Free tool for iOS and Android developers. Find where your app asks for an age range, and what to review for California's Digital Age Assurance Act."
});

const LAW = "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB1856";
const APPLE = "https://developer.apple.com/support/age-assurance/";

const rules = sheets.find((sheet) => sheet.id === "MOBILE_AGE_SIGNALS_V1")!.rules;

const questions = [
  {
    question: "What does the law ask app developers to do?",
    answer: "Ask Apple or Google for a person's age range when they download and open the app.",
    quotes: [
      {
        text: "A developer shall request a signal with respect to a particular user from an operating system provider or a covered application store when the application is downloaded onto, and launched from, a particular device.",
        source: "California Civil Code § 1798.501(d)(1)(A)",
        url: LAW
      }
    ]
  },
  {
    question: "What about apps people already have?",
    answer: "Apps updated since January 1, 2026 and downloaded before 2027 have until July 1, 2027.",
    quotes: [
      {
        text: "the developer shall request a signal from a covered application store or an operating system provider with respect to that user before July 1, 2027.",
        source: "California Civil Code § 1798.502(b)",
        url: LAW
      }
    ]
  },
  {
    question: "How does it work on iPhone?",
    answer: "Through Apple's Declared Age Range API. You get an age range, never a birthday.",
    quotes: [
      {
        text: "As of January 1, 2027, developers receive age categories automatically when requested for all Apple Accounts created on or after that date.",
        source: "Apple, age assurance",
        url: APPLE
      }
    ]
  },
  {
    question: "How does it work on Android?",
    answer: "Through Google's Play Age Signals API.",
    quotes: [
      {
        text: "[Starting January 2027] The Play Age Signals API returns age range information for users on a mandatory basis.",
        source: "Google Play, regional protections (California)",
        url: "https://developer.android.com/distribute/age-appropriate-experiences/regional-protections"
      }
    ]
  },
  {
    question: "What happens if an app ignores the answer, or uses it for ads?",
    answer: "Under the law, a developer that receives the answer is treated as knowing the age range, even if the app ignores it. Google's terms rule out advertising, marketing, profiling and analytics.",
    quotes: [
      {
        text: "a developer that receives a signal pursuant to this title shall be deemed to have actual knowledge of the age range of the user to whom that signal pertains across both of the following even if the developer willfully disregards the signal",
        source: "California Civil Code § 1798.501(d)(2)(A)",
        url: LAW
      },
      {
        text: "You may only use information from the Play Age Signals API to provide age-appropriate content and experiences in compliance with laws.",
        source: "Google Play Age Signals terms",
        url: "https://developer.android.com/google/play/age-signals/overview#terms-service"
      }
    ]
  },
  {
    question: "Can an app ask everyone?",
    answer: "The law also limits asking when it isn't required. On iOS 26.4 and later, Apple can tell your app which rules apply to a person.",
    quotes: [
      {
        text: "A person shall not request a signal with respect to a particular user from an operating system provider or a covered application store if not required to do so by this title or any other applicable law.",
        source: "California Civil Code § 1798.501(e)",
        url: LAW
      },
      {
        text: "These values are based on the person’s location and account settings, so your app doesn’t need to maintain its own list of regions.",
        source: "Apple, age assurance",
        url: APPLE
      }
    ]
  }
];

const ageGroups = [
  {
    answer: "Under 13",
    hold: "Accounts, chat, voice, camera, location, contacts, push tokens, install IDs, analytics, crash reports and ads",
    check: "Is anything collected before a parent agrees? Does the app still work without it?",
    href: "#ca-age-actual-knowledge"
  },
  {
    answer: "13 to 15",
    hold: "Selling or sharing personal information, including through ad SDKs",
    check: "Is there a clear opt-in from the teen before any of that starts?",
    href: "#ca-age-actual-knowledge"
  },
  {
    answer: "16 to 17",
    hold: "Nothing automatic from these rules",
    check: "Does the app treat this group as adults by mistake? Do your providers set a higher age?",
    href: "#ca-age-actual-knowledge"
  },
  {
    answer: "18 and over",
    hold: "Nothing",
    check: "Is the age answer used for anything else, such as ads or profiles?",
    href: "#age-signal-misuse"
  },
  {
    answer: "No answer",
    hold: "Tracking that would start by default",
    check: "What does the app do by default? Could it ask for a birthday in a neutral way?",
    href: "#ca-age-signal-request"
  }
];

const contents = [
  { id: "by-age", label: "What to check for each age group" },
  { id: "how-to-run", label: "How to run it" },
  { id: "sources", label: "What the law, Apple and Google say" },
  { id: "rules", label: "What Olite checks in your app", children: ruleToc(rules) },
  { id: "example", label: "What a finding looks like" },
  { id: "limits", label: "Your code and our limits" }
];

export default function AppAgeSignalsPage() {
  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">Free, for iOS and Android apps</p>
            <h1 className="tool-title">Check your app for California&apos;s age signal law</h1>
            <p className="tool-copy">
              California&apos;s Digital Age Assurance Act (AB 1043), often called the app age
              verification law, starts on January 1, 2027. It asks app developers to
              request a person&apos;s age range from Apple or Google. Olite helps your coding agent find where your
              app does that, and what to review.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
              <a className="button-secondary" href="#rules">
                See what it checks
              </a>
            </div>
          </div>
          <AgentPrompt />
        </div>
      </section>

      <div className="container doc-layout">
        <PageToc items={contents} />
        <div className="doc-content">
          <section id="by-age">
            <h2>What to check for each age group</h2>
            <p>
              Your app gets back an age group, not a birthday. These are the questions to ask of your code for each
              answer, not a statement of what the law requires.
            </p>
            <p>
              If children may use your app, see the{" "}
              <Link href="/tools/google-play-target-audience">Google Play target audience and COPPA checker</Link> too.
            </p>
            <div className="table-scroll" role="region" aria-label="Checks for each age group" tabIndex={0}>
              <table className="rule-table">
                <thead>
                  <tr>
                    <th scope="col">Age answer</th>
                    <th scope="col">Hold back at first</th>
                    <th scope="col">What to check</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {ageGroups.map((group) => (
                    <tr key={group.answer}>
                      <th scope="row">{group.answer}</th>
                      <td>{group.hold}</td>
                      <td>{group.check}</td>
                      <td>
                        <a href={group.href}>
                          See the rule<span className="sr-only"> for {group.answer}</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="how-to-run">
            <h2>How to run it</h2>
            <ol className="bullet-list">
              <li>
                <Link href="/mcp">Connect Olite to your agent</Link>. It&apos;s one free setup, and it includes all
                of our other checks too.
              </li>
              <li>Open your app&apos;s project and ask: &ldquo;Use Olite to check this app for age signal issues.&rdquo;</li>
              <li>Your agent lists what it found, with file names, line numbers and sources.</li>
            </ol>
          </section>

          <section id="sources">
            <h2>What the law, Apple and Google say</h2>
            {questions.map((item) => (
              <article className="doc-entry" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
                {item.quotes.map((quote) => (
                  <figure className="source-quote" key={quote.text}>
                    <blockquote cite={quote.url}>&ldquo;{quote.text}&rdquo;</blockquote>
                    <figcaption>
                      <a href={quote.url}>{quote.source}</a>
                    </figcaption>
                  </figure>
                ))}
              </article>
            ))}
            <p>
              Civil Code quotes are the text of AB 1856 (Chapter 184, Statutes of 2026), which amended AB 1043. We last
              checked them on December 27, 2026, reading the law from a{" "}
              <a href="https://www.govbuddy.com/california/bills/ab-1856/">public copy of the signed bill</a>. Use the
              official text linked above for exact wording.
            </p>
          </section>

          <section id="rules">
            <h2>What Olite checks in your app</h2>
            <p>
              These are the rules your agent gets from Olite. It looks for each pattern in your code, then shows you the
              file, the line and the source.
            </p>
            <SheetRules rules={rules} />
          </section>

          <section id="example">
            <h2>What a finding looks like</h2>
            <dl className="finding-example">
              <dt>Pattern detected</dt>
              <dd>
                <code>Sentry.init</code> runs at app start (<code>App.tsx:8</code>). The age range is requested later (
                <code>App.tsx:93</code>).
              </dd>
              <dt>Why it may matter</dt>
              <dd>Crash data could be collected before the app knows whether someone is under 13.</dd>
              <dt>Suggested next step</dt>
              <dd>Start it after the age answer, or review it with your legal counsel.</dd>
            </dl>
            <p>
              Works with Swift, Kotlin, Java, Expo and React Native. Connect Olite once, and your agent gets this check
              and all the others.
            </p>
            <div className="hero-actions compact">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
            </div>
          </section>

          <section id="limits">
            <h2>Your code and our limits</h2>
            <p>
              The check runs on your computer and only reads files. Your agent sees the results and any files it
              opens, so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
            <p>
              Olite points to patterns and quotes its sources. It can miss things, and a result with no findings
              doesn&apos;t mean your app meets the law. The rules are a draft that a lawyer hasn&apos;t reviewed. It
              covers California in detail and only points to other places. It can&apos;t see your store forms or where
              your app is sold.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
