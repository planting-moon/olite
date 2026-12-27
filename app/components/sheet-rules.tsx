import { Fragment } from "react";

import type { SheetRule } from "@/mcp/src/sheets";

type Field = { label: string; text: string; items: string[]; quotes: Array<{ from: string; quote: string }> };

// Headings on the page for the labels used in the sheets.
const LABELS: Record<string, string> = {
  "When Olite Surfaces This": "Worth a look when",
  "Do not surface": "Olite doesn't flag",
  "Ask, don't surface": "Depends on the reason",
  "Use this to": "A useful habit"
};

/** Reads one rule from a skill sheet, so the page always says what the agent is told. */
function readFields(rule: SheetRule): Field[] {
  const fields: Field[] = [];

  for (const line of rule.text.split("\n")) {
    const top = /^\* \*\*(.+?):\*\*\s*(.*)$/.exec(line);
    const nested = /^ {2}\* (.*)$/.exec(line);
    const quote = /^ {4}> "(.*)"$/.exec(line);
    const field = fields.at(-1);

    if (top) {
      fields.push({ label: top[1], text: top[2], items: [], quotes: [] });
    } else if (nested && field) {
      field.items.push(nested[1]);
    } else if (quote && field) {
      field.quotes.push({ from: field.items.pop()?.replace(/:$/, "") ?? "", quote: quote[1] });
    }
  }
  return fields;
}

function Inline({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a href={link[2]} key={index}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** The same link target for a rule and its line in the table of contents. */
export function ruleToc(rules: SheetRule[]) {
  return rules.map((rule) => ({ id: ruleAnchor(rule), label: rule.title }));
}

function ruleAnchor(rule: SheetRule): string {
  return rule.id.toLowerCase().replaceAll("_", "-");
}

export function SheetRules({ rules }: { rules: SheetRule[] }) {
  return rules.map((rule) => {
    const fields = readFields(rule);
    const summary = fields.find((field) => field.label === "Summary");
    const quotes = fields.flatMap((field) => field.quotes);
    const sources = fields.find((field) => field.label === "Primary Sources");
    const notes = fields.filter((field) => field.label in LABELS);

    return (
      <article className="doc-entry sheet-rule" id={ruleAnchor(rule)} key={rule.id}>
        <h3>{rule.title}</h3>
        {summary ? (
          <p>
            <Inline text={summary.text} />
          </p>
        ) : null}
        {notes.map((field) => (
          <div key={field.label}>
            <h4>{LABELS[field.label]}</h4>
            {field.text ? (
              <p>
                <Inline text={field.text.charAt(0).toUpperCase() + field.text.slice(1)} />
              </p>
            ) : null}
            {field.items.length > 0 ? (
              <ul className="bullet-list">
                {field.items.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        {quotes.length > 0 ? (
          <details>
            <summary>
              Read the source quotes ({quotes.length})<span className="sr-only"> for {rule.title}</span>
            </summary>
            {quotes.map((entry) => (
              <figure className="source-quote" key={entry.quote}>
                <blockquote>&ldquo;{entry.quote}&rdquo;</blockquote>
                <figcaption>
                  <Inline text={entry.from} />
                </figcaption>
              </figure>
            ))}
            {sources ? (
              <p className="source-links">
                Sources: <Inline text={sources.text} />
              </p>
            ) : null}
          </details>
        ) : null}
      </article>
    );
  });
}
