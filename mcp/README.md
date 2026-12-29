# Olite for coding agents

Free, open source compliance checks that your coding agent can run on your apps, websites and posts. Works with Claude Code, Codex, Cursor, VS Code and other agents that support MCP.

You need Node 20 or newer.

## Set up

**Claude Code**

```
claude mcp add olite "--" npx -y olite-mcp@latest
```

**Codex**

```
codex mcp add olite "--" npx -y olite-mcp@latest
```

**Cursor**, in `.cursor/mcp.json`

```json
{ "mcpServers": { "olite": { "command": "npx", "args": ["-y", "olite-mcp@latest"] } } }
```

**VS Code**, in `.vscode/mcp.json`

```json
{ "servers": { "olite": { "command": "npx", "args": ["-y", "olite-mcp@latest"] } } }
```

On Windows, if your agent can't start it, use `cmd` as the command and `/c npx -y olite-mcp@latest` as the arguments.

Then open your project and ask: "Use Olite to check this app."

## What it checks

| Tool | What it does |
|---|---|
| `check_age_signals` | Finds where an iOS or Android app asks for an age, what personal data it may collect, and what to review for California's law, COPPA and Google Play's Families rules |
| `check_privacy_policy` | Lists the topics a privacy policy covers and which weren't found |
| `scan_site` | Scans a website, including one on localhost, for accessibility, privacy and security issues |
| `list_checks` | Lists the rules, by platform and region |
| `get_check` | Returns one rule or a full rule sheet, including FTC ad disclosures |

## Your code and our limits

Olite runs on your computer, only reads files, and never uploads your code. Your agent sees the results and any files it opens, so its own privacy terms apply to those.

Olite is a scanning tool, not a lawyer, and nothing it reports is legal advice. It can miss things, and a result with no findings doesn't mean your project meets any law. Speak with a lawyer about anything important.

More at [olite.dev](https://olite.dev).
