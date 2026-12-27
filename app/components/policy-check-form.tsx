"use client";

import { useState } from "react";

import type { PolicyCheckResult } from "@/lib/privacy-policy";

export function PolicyCheckForm() {
  const [url, setUrl] = useState("");
  const [region, setRegion] = useState<"eu" | "us">("eu");
  const [result, setResult] = useState<PolicyCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode: "policy", url, privacyRegion: region })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error ?? "The policy could not be checked.");
      }
      setResult(payload);
    } catch (checkError) {
      setError(checkError instanceof Error ? checkError.message : "The policy could not be checked.");
    } finally {
      setPending(false);
    }
  }

  const missing = result?.topics.filter((topic) => !topic.found) ?? [];
  const found = result?.topics.filter((topic) => topic.found) ?? [];

  return (
    <div className="split-grid">
      <section className="scanner-panel">
        <p className="kicker">Privacy policy checker</p>
        <form className="scanner-form" onSubmit={onSubmit}>
          <label className="label">
            Website or privacy policy URL
            <input
              className="input"
              type="text"
              inputMode="url"
              placeholder="example.com/privacy"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              required
            />
          </label>
          <label className="label">
            Who visits the site
            <select className="select" value={region} onChange={(event) => setRegion(event.target.value as "eu" | "us")}>
              <option value="eu">Including people in the EU</option>
              <option value="us">Only people in the US</option>
            </select>
          </label>
          <p className="form-note">
            Olite finds the policy, reads it, and looks for topics that privacy laws ask about. English only. This is
            not legal advice.
          </p>
          <div className="inline-row">
            <span className="limit-badge">Free, with a daily limit</span>
            <button className="button" type="submit" disabled={pending}>
              {pending ? "Reading..." : "Check privacy policy"}
            </button>
          </div>
        </form>
      </section>
      <section className="result-panel" aria-live="polite">
        {error ? <p role="alert">{error}</p> : null}
        {result ? (
          <>
            <p className="kicker">Result</p>
            <h2>
              Found {found.length} of {result.topics.length} topics
            </h2>
            <p className="muted">
              Checked <a href={result.policyUrl}>{result.policyUrl}</a> ({result.wordCount.toLocaleString("en-US")} words)
            </p>
            {missing.length > 0 ? <h3>Not found, worth a look</h3> : null}
            <ul className="issue-list">
              {missing.map((topic) => (
                <li className="issue-item" key={topic.id}>
                  <strong>{topic.title}</strong>
                  <p className="issue-copy">{topic.why}</p>
                  {topic.quote && topic.source ? (
                    <p className="issue-copy">
                      &ldquo;{topic.quote}&rdquo; <a href={topic.source.url}>{topic.source.name}</a>
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            {found.length > 0 ? <h3>Found</h3> : null}
            <ul className="issue-list">
              {found.map((topic) => (
                <li className="issue-item" key={topic.id}>
                  <strong>{topic.title}</strong>
                  <p className="issue-copy">In the policy: &ldquo;{topic.excerpt}&rdquo;</p>
                </li>
              ))}
            </ul>
            <h3>Not checked</h3>
            <ul className="bullet-list">
              {result.notChecked.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </>
        ) : error ? null : (
          <div className="empty-state">
            <h3>Your result will show here</h3>
            <p>You&apos;ll see which topics the policy covers, the sentence that matched, and what to look at next.</p>
          </div>
        )}
      </section>
    </div>
  );
}
