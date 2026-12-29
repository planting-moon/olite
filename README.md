# Olite

Olite is a lightweight website compliance scanner focused on accessibility, privacy, communication consent, and basic security. It starts with public website crawling and analysis, then expands later into codebase-aware and authenticated scanning where broader access is available.

The goal is to help teams identify practical, machine-detectable compliance issues before they become legal, accessibility, trust, or conversion problems.

## Why Olite

Many teams do not know they have obvious compliance-related website issues until:

- a customer reports a problem
- an accessibility blocker is discovered
- privacy practices are questioned
- legal risk starts to appear
- a client or auditor flags a gap

Existing tools can be expensive, broad, or designed for large enterprises. Olite is intended to be a simpler first step: crawl a website, surface obvious issues, and point users toward what to fix next.

## Core Principles

- Practical rather than enterprise-heavy
- Local-first where possible
- No source code uploaded by default
- Focused on actionable findings
- Clear enough for developers, agencies, and non-technical operators

## Planned Product Shape

Olite is currently planned around three experiences:

### 1. Public Website Scanner

A limited scan available from the web for a small number of public pages per day.

This is intended to let users quickly evaluate a site and see headline issues before installing anything.

The first product direction is based on public website crawling and analysis rather than requiring source code access.

### 2. Desktop App

A future guided experience for users who want deeper scans, readable reports, and a visual workflow.

### 3. CLI

The likely first paid product: a command-line scanner for developers who want local analysis, repeatable scans, and future workflow integration.

## Planned MVP Scope

The MVP is intentionally narrow. The focus is on developer-adjacent website compliance checks that can be detected automatically.

The first version is centered on publicly crawlable websites. Deeper codebase-aware and authenticated scanning are later roadmap items.

### Accessibility

- missing alt text
- missing form labels
- color contrast issues
- other obvious WCAG-related issues where detectable

### Privacy and Cookie Consent

- tracking scripts detected
- cookie banner detected or missing
- privacy policy detected or missing
- possible tracking before consent

### Basic Web Security

- HTTPS enforcement
- missing security headers
- basic public web configuration checks

### Communication Consent

- email capture forms detected
- consent checkbox present or absent
- basic consent-related signals where detectable

## What Olite Is Not

Olite is not initially intended to be:

- a law firm
- a formal auditor
- a complete SOC 2 management platform
- a full enterprise GRC suite
- a general HR compliance platform

## Future Direction

One possible future expansion area for Olite is AI compliance readiness.

As frameworks such as the EU AI Act develop, there may be room for machine-detectable checks around areas like transparency, disclosure, governance signals, and privacy-related implementation issues.

This is not part of the initial MVP, but it is a meaningful area the project may explore later.

Web and mobile app scanning may also be explored later, after the website-focused scanner is established.

## Current Status

Olite is in the early concept and planning stage.

This repository currently serves as the project home while the product scope, MVP, and implementation approach are being defined.

The current local prototype now includes:

- a shared scan engine in [lib/scanner-core.ts](lib/scanner-core.ts)
- shared scan types and helpers in [lib/scan/types.ts](lib/scan/types.ts) and [lib/scan/helpers.ts](lib/scan/helpers.ts)
- an Electron desktop shell in [desktop/src/main.ts](desktop/src/main.ts)
- a new CLI entry point in [cli/src/main.ts](cli/src/main.ts)

That gives the project a clean base where the desktop app and CLI can both wrap the same underlying scan logic.

The intended direction is:

- public web engine for fetched HTML, headers, and crawl-visible issues
- codebase engine for local repo and framework-aware analysis
- browser runtime engine later for hydrated UI states and click-through interaction checks

## Use Olite with a coding agent

[mcp/](mcp/) is a local MCP server, so any agent that supports MCP can run Olite's checks. Setup steps: [olite.dev/mcp](https://olite.dev/mcp). Agents can read [olite.dev/llms.txt](https://olite.dev/llms.txt).

| Tool | What it does |
|---|---|
| `check_age_signals` | Finds where a mobile app asks for an age, what personal data it may collect, and what to review |
| `check_privacy_policy` | Lists the topics a privacy policy covers and which weren't found, with sources |
| `scan_site` | Scans a website, including one on localhost |
| `list_checks` | Lists the rules, by platform and region |
| `get_check` | Returns one rule or a full skill sheet |

Optional settings for `check_age_signals` go in `olite.config.json` in the app's folder:

```json
{ "skipRules": ["CA_AGE_SIGNAL_REQUEST"], "ignorePaths": ["old-app"] }
```

To build it from source: `npm ci`, `npm ci --prefix mcp`, then `npm run mcp:build`. The file is written to `public/olite-mcp.cjs`.

## Local Development

- `npm install`
- `npm run desktop:start` to launch the desktop prototype
- `npm run cli:start -- --url https://example.com --max-pages 5 --output ./tmp/example-report.json` to run the new CLI wrapper

## Billing And Download Wiring

The website pricing and download calls-to-action can now be driven by environment variables in [.env.example](.env.example).

Useful values:

- `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID` to turn on the Stripe checkout
- `NEXT_PUBLIC_OLITE_DESKTOP_DOWNLOAD_URL` for the current desktop beta download URL
- `NEXT_PUBLIC_OLITE_RELEASES_URL` for the public releases page fallback

## License

This project is licensed under the [MIT License](LICENSE).

## Disclaimer

Olite is intended to help identify practical compliance risks and implementation issues. It is not legal advice, and it is not a substitute for a lawyer, auditor, or qualified compliance expert.

## AI Disclosure

This README was drafted with AI assistance and reviewed for project use.
