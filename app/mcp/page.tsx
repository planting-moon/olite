import type { Metadata } from "next";
import Link from "next/link";

import { AgentPrompt } from "@/app/components/agent-prompt";
import { PageToc } from "@/app/components/page-toc";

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
    title: "California age signals",
    href: "/tools/app-age-signals",
    copy: "Finds where an iOS or Android app asks for an age range, and what to review before the new law starts.",
    ask: "Use Olite to check this app for age signal issues."
  },
  {
    title: "Privacy policy review",
    href: "/tools/privacy",
    copy: "Lists what a policy covers and what may be missing. Your agent can then compare it with what your code collects.",
    ask: "Use Olite to check our privacy policy against this code."
  },
  {
    title: "Accessibility, privacy and security",
    href: "/what-olite-checks",
    copy: "Scans a live site, or one running on your computer, for issues visible in its HTML.",
    ask: "Use Olite to scan http://localhost:3000."
  },
  {
    title: "Ad and AI disclosures",
    href: "/tools/social-media-disclosures",
    copy: "Gives your agent the FTC and New York disclosure rules, with quotes, to review a script or caption.",
    ask: "Use Olite to review this video script for missing disclosures."
  }
];

const contents = [
  { id: "included", label: "What's included" },
  {
    id: "setup",
    label: "Setup",
    children: agents.map((agent) => ({ id: agent.name.toLowerCase().replaceAll(" ", "-"), label: agent.name }))
  },
  { id: "limits", label: "Your code and our limits" }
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
          <AgentPrompt />
        </div>
      </section>

      <div className="container doc-layout">
        <PageToc items={contents} />
        <div className="doc-content">
          <section id="included">
            <h2>What&apos;s included</h2>
            {checks.map((check) => (
              <article className="doc-entry" key={check.title}>
                <h3>
                  <Link href={check.href}>{check.title}</Link>
                </h3>
                <p>{check.copy}</p>
                <p>
                  Try asking: <em>&ldquo;{check.ask}&rdquo;</em>
                </p>
              </article>
            ))}
          </section>

          <section id="setup">
            <h2>Setup</h2>
            <p>
              You need Node 20 or newer. Download the file, then add it to your agent using its full path. Olite uses
              MCP, an open standard, so other agents that support it work too.
            </p>
            {agents.map((agent) => (
              <div className="doc-entry" id={agent.name.toLowerCase().replaceAll(" ", "-")} key={agent.name}>
                <h3>{agent.name}</h3>
                <p>{agent.where}</p>
                <pre className="code-block" tabIndex={0}>
                  <code>{agent.code}</code>
                </pre>
              </div>
            ))}
            <p>
              On Windows, write the path with forward slashes, like C:/Tools/olite-mcp.cjs. To get new checks later,
              download the file again and replace the old one.
            </p>
          </section>

          <section id="limits">
            <h2>Your code and our limits</h2>
            <p>
              Olite runs on your computer and only reads files. It never uploads your code. Your agent sees the results
              and any files it opens, so its own privacy terms apply to those. The code is{" "}
              <Link href="https://github.com/planting-moon/olite/tree/main/mcp">open source</Link>.
            </p>
            <p>
              Olite points to patterns and quotes its sources. It can miss things, and a result with no findings
              doesn&apos;t mean your project meets any law. Ask a lawyer about anything important.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
