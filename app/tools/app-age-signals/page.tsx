import type { Metadata } from "next";
import Link from "next/link";

const title = "California App Age Signal Checker";
const description =
  "Free check for iOS and Android apps: find where your code asks Apple or Google for an age range, before California's Digital Age Assurance Act starts on January 1, 2027.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://olite.dev/tools/app-age-signals" },
  openGraph: { title: `${title} | Olite`, description, url: "https://olite.dev/tools/app-age-signals" }
};

const agents = [
  { name: "Claude Code", where: "Run in a terminal", code: "claude mcp add olite -- node /full/path/to/olite-mcp.cjs" },
  { name: "Codex", where: "Run in a terminal", code: "codex mcp add olite -- node /full/path/to/olite-mcp.cjs" },
  {
    name: "Cursor",
    where: "Add to .cursor/mcp.json",
    code: `{
  "mcpServers": {
    "olite": {
      "command": "node",
      "args": ["/full/path/to/olite-mcp.cjs"]
    }
  }
}`
  },
  {
    name: "VS Code",
    where: "Add to .vscode/mcp.json",
    code: `{
  "servers": {
    "olite": {
      "command": "node",
      "args": ["/full/path/to/olite-mcp.cjs"]
    }
  }
}`
  }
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
              California&apos;s Digital Age Assurance Act starts on January 1, 2027. It asks app developers to
              request a person&apos;s age range from Apple or Google. Olite helps your coding agent find where your
              app does that, and what to review.
            </p>
            <div className="hero-actions">
              <a className="button" download href="/olite-mcp.cjs">
                Download Olite for agents
              </a>
              <a className="button-secondary" href="/skills/mobile-app-age-signals.md">
                Read the rules
              </a>
            </div>
          </div>
          <aside className="section-panel">
            <p className="kicker">What it looks for</p>
            <h2>Five things to review</h2>
            <ul className="bullet-list">
              <li>Whether the app asks for an age range at launch</li>
              <li>Who gets asked, and who is missed</li>
              <li>Analytics, ads or crash reports that start before the answer</li>
              <li>The age answer being sent somewhere it shouldn&apos;t go</li>
              <li>Whether your privacy policy matches what the code does</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container section-panel">
          <p className="kicker">Setup</p>
          <h2>Works with the agent you already use</h2>
          <p className="section-copy">
            Olite is one file that runs on your computer with Node 20 or newer. It uses MCP, an open standard
            that many coding agents support. Download the file, then add it to your agent using its full path.
          </p>
          {agents.map((agent) => (
            <div key={agent.name}>
              <h3>{agent.name}</h3>
              <p className="muted">{agent.where}</p>
              <pre className="code-block" tabIndex={0}>
                <code>{agent.code}</code>
              </pre>
            </div>
          ))}
          <h3>Then ask your agent</h3>
          <pre className="code-block" tabIndex={0}>
            <code>Use Olite to check this app for age signal issues.</code>
          </pre>
          <p className="section-copy">
            On Windows, write the path with forward slashes, like C:/Tools/olite-mcp.cjs. No MCP support? Give
            your agent <a href="/skills/mobile-app-age-signals.md">the rules as a text file</a> instead.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-grid">
          <div className="section-panel">
            <p className="kicker">Your code</p>
            <h2>Olite never uploads it</h2>
            <p className="section-copy">
              The check runs on your computer and only reads files. Your agent sees the results and any files it
              opens, so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
          </div>
          <div className="section-panel">
            <p className="kicker">Limits</p>
            <h2>A first check, not legal advice</h2>
            <p className="section-copy">
              Olite points to patterns and quotes its sources. It can miss things, and a result with no findings
              doesn&apos;t mean your app meets the law. The rules are a draft that a lawyer hasn&apos;t reviewed. It
              doesn&apos;t cover other states&apos; age laws, your store forms, or where your app is sold.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
