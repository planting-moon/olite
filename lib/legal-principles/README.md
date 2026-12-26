# Legal Principles Catalog

`catalog.json` is the machine-readable, citation-anchored source of truth for the
compliance checks Olite can detect. It is designed to be consumed by:

- the existing scanner engines (`lib/scanner-core.ts`, `lib/issue-guidance.ts`)
- the CLI and desktop surfaces
- the future Freesurf compliance agent skill (b2b, zero-knowledge)

It is a knowledge artifact, not code: language-agnostic JSON so any agent runtime
or scanner surface can load it without a build step.

## Why a catalog and not just docs

`docs/Compliance_foundations.md` isolates the legal principles in prose. This
catalog turns the same principles into structured, versioned records where every
check links:

- **what** it detects (the machine-observable signal)
- **why** it exists (jurisdiction → instrument → article / success criterion)
- **how** it is verified (static DOM, rendered browser, interaction flow, network)
- **where** it is available (hosted / desktop / CLI)
- **how confident** the finding is, and whether manual review is still required

## Schema (v0.1.0)

Top level:

| Field | Description |
|---|---|
| `schemaVersion` | Catalog format version |
| `id` / `name` | Catalog identity |
| `frameworkAnchors` | The isolated legal/technical instruments the whole catalog references |
| `domains[]` | Implemented or documented check groups (accessibility, privacy, consent, security) |
| `plannedDomains[]` | Exploratory domains not yet built (marketing/FTC, employment/HR) |

`frameworkAnchors[]` entries:

| Field | Description |
|---|---|
| `instrument` | Law or standard name |
| `scope` | Domain it belongs to |
| `role` | How it is used (primary baseline, market context, planned) |
| `references` | Optional list of article/section identifiers |

`domains[].rules[]` entries:

| Field | Description |
|---|---|
| `id` | Stable slug (`<domain>.<rule>`) used to reference the rule from code or agents |
| `title` | Plain-language issue title (matches existing scanner issue titles where implemented) |
| `category` | Rule group within the domain |
| `severity` | Default severity (`low` / `medium` / `high`) |
| `status` | `implemented` (in scanner code), `documented` (roadmap principle), `planned` (future domain) |
| `legalAnchors[]` | `{ instrument, level?, reference, note? }` citations |
| `detection` | `{ signal, verificationMethod, confidence, surfaces[], manualReviewRecommended }` |
| `guidance` | `{ suggestedFix, limitationNote }` |

`detection.verificationMethod` values mirror `IssueVerificationMethod` in
`lib/scan/types.ts`: `static-dom`, `rendered-browser`, `accessibility-tree`,
`interaction-flow`, `network-runtime`.

## Relationship to existing code

Rules with `status: "implemented"` currently live as string-matched issue titles
in `lib/scanner-core.ts` and `lib/issue-guidance.ts`. The long-term goal is to make
this catalog the single definition, so:

- issue titles, severity, and suggested fixes come from the catalog instead of
  hardcoded string tables
- new domains (FTC marketing, HR) are added as `plannedDomains` → `domains` entries
  with their own `legalAnchors`, without touching the core scanner

## Disclaimer

This catalog helps identify practical compliance signals. It is not legal advice
and not a substitute for a lawyer or qualified compliance expert.
