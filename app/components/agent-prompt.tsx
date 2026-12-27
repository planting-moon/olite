/** The one set of instructions agents need, used on every page that offers it. */
export function AgentPrompt() {
  return (
    <aside className="section-panel">
      <p className="kicker">Let your agent do it</p>
      <h2>Paste this to your agent</h2>
      <pre className="code-block code-block-wrap">
        <code>Read https://olite.dev/llms.txt and set up Olite for this project.</code>
      </pre>
      <p className="section-copy">It will find the setup steps, the list of checks, and how to report results.</p>
    </aside>
  );
}
