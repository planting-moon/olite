import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { PageToc } from "@/app/components/page-toc";
import { SheetRules, ruleToc } from "@/app/components/sheet-rules";
import { sheets } from "@/mcp/src/sheets";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  path: "/tools/google-play-target-audience",
  title: "Free Google Play Target Audience & COPPA Checker",
  description:
    "Rejected for “Inaccurate Target Audience”? See what Google Play asks for, and let your coding agent check your app for age screens, data and AI chat rules."
});

const AUDIENCE = "https://support.google.com/googleplay/android-developer/answer/9867159";
const FAMILIES = "https://support.google.com/googleplay/android-developer/answer/9893335";

const rules = sheets.find((sheet) => sheet.id === "MOBILE_APP_CHILDREN_V1")!.rules;

const choices = [
  {
    audience: "Children only",
    groups: "Only groups under 13",
    listing: "Can appeal to children",
    app: "Families rules for everyone"
  },
  {
    audience: "Everyone, children included",
    groups: "Children's groups and older ones",
    listing: "Remove excessive elements that appeal mainly to children",
    app: "Neutral age screen where needed, and Families rules for children and people of unknown age"
  },
  {
    audience: "Older people only",
    groups: "Only 13 and over, or 18 and over",
    listing: "Remove elements that appeal mainly to children",
    app: "Check that the app itself doesn't look made for children"
  }
];

const contents = [
  { id: "rejected", label: "What the rejection means" },
  { id: "choices", label: "Three ways to fix it" },
  { id: "drawings", label: "Do cartoons have to go?" },
  { id: "how-to-run", label: "Check your app" },
  { id: "rules", label: "What Olite checks", children: ruleToc(rules) },
  { id: "limits", label: "Your code and our limits" }
];

export default function GooglePlayTargetAudiencePage() {
  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">Free, for iOS and Android apps</p>
            <h1 className="tool-title">Google Play target audience and COPPA checker</h1>
            <p className="tool-copy">
              Google Play can reject an app when its age groups don&apos;t match how it looks. We got this rejection for
              our own language app, so we turned what we learned into a check your coding agent can run.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/mcp">
                Connect Olite to your agent
              </Link>
              <a className="button-secondary" href="#choices">
                See the three fixes
              </a>
            </div>
          </div>
          <AgentPrompt />
        </div>
      </section>

      <div className="container doc-layout">
        <PageToc items={contents} />
        <div className="doc-content">
          <section id="rejected">
            <h2>What &ldquo;Inaccurate Target Audience&rdquo; means</h2>
            <p>
              In Play Console you tick the age groups your app is for. Google then looks at your store listing and your
              app and decides whether it agrees.
            </p>
            <figure className="source-quote">
              <blockquote cite={AUDIENCE}>
                &ldquo;If your app is not primarily designed for children under 13 but your listing contains marketing
                elements that suggest otherwise (such as youthful animation or young characters in the graphic assets),
                Google Play may reject your app.&rdquo;
              </blockquote>
              <figcaption>
                <a href={AUDIENCE}>Google Play, target audience settings</a>
              </figcaption>
            </figure>
          </section>

          <section id="choices">
            <h2>Three ways to fix it</h2>
            <p>Start with who the app is really for. Each answer leads to a different fix.</p>
            <div className="table-scroll" role="region" aria-label="Fixes for each audience" tabIndex={0}>
              <table className="rule-table">
                <thead>
                  <tr>
                    <th scope="col">The app is for</th>
                    <th scope="col">Age groups to tick</th>
                    <th scope="col">Store listing</th>
                    <th scope="col">The app itself</th>
                  </tr>
                </thead>
                <tbody>
                  {choices.map((choice) => (
                    <tr key={choice.audience}>
                      <th scope="row">{choice.audience}</th>
                      <td>{choice.groups}</td>
                      <td>{choice.listing}</td>
                      <td>{choice.app}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>This is our summary of the options Google lists. Follow the wording in your own rejection message first.</p>
          </section>

          <section id="drawings">
            <h2>Do cartoons have to go?</h2>
            <p>
              Not always. The rejection we got asked for changes to the store listing, meaning the icon, screenshots,
              feature graphic and description. For an app that includes children, we didn&apos;t find a rule against
              drawings inside it. If you tick only older groups, the art inside the app can still count against you:
            </p>
            <figure className="source-quote">
              <blockquote cite={FAMILIES}>
                &ldquo;Regardless of what you identify in the Google Play Console, if you choose to include imagery and
                terminology in your app that could be considered targeting children, this may impact Google Play&apos;s
                assessment of your declared target audience.&rdquo;
              </blockquote>
              <figcaption>
                <a href={FAMILIES}>Google Play Families policies</a>
              </figcaption>
            </figure>
          </section>

          <section id="how-to-run">
            <h2>Check your app</h2>
            <ol className="bullet-list">
              <li>
                <Link href="/mcp">Connect Olite to your agent</Link>. It&apos;s one free setup with every check.
              </li>
              <li>
                Open your app&apos;s project and ask: &ldquo;Use Olite to check this app for Google Play&apos;s children
                rules.&rdquo;
              </li>
              <li>
                Tell your agent which age groups you ticked, and show it your store images. It can&apos;t see those in
                your code.
              </li>
            </ol>
            <p>
              Your agent gets a list of the personal data your app may collect, any age screen, and any AI service it
              calls, with files and line numbers. For the new state laws, see the{" "}
              <Link href="/tools/app-age-signals">app age law checker</Link>.
            </p>
          </section>

          <section id="rules">
            <h2>What Olite checks</h2>
            <p>These are the rules your agent gets, with the source for each one. We last compared the quotes on December 29, 2026.</p>
            <SheetRules rules={rules} />
          </section>

          <section id="limits">
            <h2>Your code and our limits</h2>
            <p>
              The check runs on your computer and only reads files. Your agent sees the results and any files it opens,
              so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
            <p>
              Olite points to patterns and quotes its sources. It can miss things, and it can&apos;t tell you whether
              Google will approve your app. The rules are a draft that a lawyer hasn&apos;t reviewed. Apple&apos;s Kids
              category isn&apos;t covered yet.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
