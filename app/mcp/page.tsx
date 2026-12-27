import type { Metadata } from "next";
import Link from "next/link";

const title = "Free Compliance MCP Server for Coding Agents";
const description =
  "Connect Olite to Claude Code, Codex, Cursor or VS Code. One free MCP download gives your agent every Olite check for apps, websites and social posts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://olite.dev/mcp" },
  openGraph: { title: `${title} | Olite`, description, url: "https://olite.dev/mcp" }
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

const checks = [
  {
    kicker: "Mobile apps",
    title: "California age signals",
    href: "/tools/app-age-signals",
    copy: "Finds where an iOS or Android app asks for an age range, and what to review before the new law starts.",
    ask: "Use Olite to check this app for age signal issues."
  },
  {
    kicker: "Privacy policies",
    title: "Privacy policy review",
    href: "/tools/privacy",
    copy: "Lists what a policy covers and what may be missing. Your agent can then compare it with what your code collects.",
    ask: "Use Olite to check our privacy policy against this code."
  },
  {
    kicker: "Websites",
    title: "Accessibility, privacy and security",
    href: "/what-olite-checks",
    copy: "Scans a live site, or one running on your computer, for issues visible in its HTML.",
    ask: "Use Olite to scan http://localhost:3000."
  },
  {
    kicker: "Social posts",
    title: "Ad and AI disclosures",
    href: "/tools/social-media-disclosures",
    copy: "Gives your agent the FTC and New York disclosure rules, with quotes, to review a script or caption.",
    ask: "Use Olite to review this video script for missing disclosures."
  }
];

export default function McpPage() {
  return (
    <>
      <section className="tool-page-hero">
        <div className="container split-grid tool-hero-grid">
          <div>
            <p className="eyebrow">Free and open source</p>
            <h1 className="tool-title">Give your coding agent every Olite check</h1>
            <p className="tool-copy">
              Olite is one file that runs on your computer. Connect it once, and your agent can use all of our
              checks on your code, your website and your posts.
            </p>
            <div className="hero-actions">
              <a className="button" download href="/olite-mcp.cjs">
                Download Olite
              </a>
              <a className="button-secondary" href="#setup">
                See setup steps
              </a>
            </div>
          </div>
          <aside className="section-panel">
            <p className="kicker">Let your agent do it</p>
            <h2>Paste this to your agent</h2>
            <pre className="code-block code-block-wrap">
              <code>Read https://olite.dev/llms.txt and set up Olite for this project.</code>
            </pre>
            <p className="section-copy">It will find the setup steps, the list of checks, and how to report results.</p>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="section-title">What&apos;s included</h2>
          <div className="steps-grid">
            {checks.map((check) => (
              <article className="feature-card" key={check.title}>
                <p className="kicker">{check.kicker}</p>
                <h3>{check.title}</h3>
                <p className="muted">{check.copy}</p>
                <p>&ldquo;{check.ask}&rdquo;</p>
                <Link className="button-secondary" href={check.href}>
                  About this check
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" id="setup">
        <div className="container section-panel">
          <p className="kicker">Setup</p>
          <h2>Works with the agent you already use</h2>
          <p className="section-copy">
            You need Node 20 or newer. Download the file, then add it to your agent using its full path. Olite uses
            MCP, an open standard, so other agents that support it work too.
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
          <p className="section-copy">
            On Windows, write the path with forward slashes, like C:/Tools/olite-mcp.cjs. To get new checks later,
            download the file again and replace the old one.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container split-grid">
          <div className="section-panel">
            <p className="kicker">Your code</p>
            <h2>Olite never uploads it</h2>
            <p className="section-copy">
              Olite runs on your computer and only reads files. Your agent sees the results and any files it opens,
              so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
          </div>
          <div className="section-panel">
            <p className="kicker">Limits</p>
            <h2>A first check, not legal advice</h2>
            <p className="section-copy">
              Olite points to patterns and quotes its sources. It can miss things, and a result with no findings
              doesn&apos;t mean your project meets any law. Ask a lawyer about anything important.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
