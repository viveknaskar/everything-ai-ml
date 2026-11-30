"use client";

import { useEffect, useState } from "react";
import type { LearningPath } from "@/data/paths";
import type { Resource } from "@/data/resources";

type Progress = { steps: string[]; checks: number[] };

const storageKey = (id: string) => `path-progress:${id}`;

function loadProgress(id: string): Progress {
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    if (!raw) return { steps: [], checks: [] };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      steps: Array.isArray(parsed.steps) ? parsed.steps : [],
      checks: Array.isArray(parsed.checks) ? parsed.checks : [],
    };
  } catch {
    return { steps: [], checks: [] };
  }
}

function saveProgress(id: string, progress: Progress) {
  try {
    window.localStorage.setItem(storageKey(id), JSON.stringify(progress));
  } catch {
    // Storage can be unavailable (private mode, blocked site data); progress just won't persist.
  }
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className="mt-0.5 w-5 h-5 shrink-0 rounded-md flex items-center justify-center transition-all"
      style={{
        border: `1.5px solid ${checked ? "#6366f1" : "var(--text-muted)"}`,
        background: checked ? "#6366f1" : "transparent",
      }}
    >
      {checked && (
        <svg className="w-3.5 h-3.5" fill="none" stroke="#fff" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </span>
  );
}

export interface ResolvedStep {
  url: string;
  focus: string;
  resource: Resource;
}

export default function PathProgress({ path, steps }: { path: LearningPath; steps: ResolvedStep[] }) {
  const [progress, setProgress] = useState<Progress>({ steps: [], checks: [] });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProgress(loadProgress(path.id));
  }, [path.id]);

  const update = (next: Progress) => {
    setProgress(next);
    saveProgress(path.id, next);
  };

  const toggleStep = (url: string) =>
    update({
      ...progress,
      steps: progress.steps.includes(url) ? progress.steps.filter((u) => u !== url) : [...progress.steps, url],
    });

  const toggleCheck = (i: number) =>
    update({
      ...progress,
      checks: progress.checks.includes(i) ? progress.checks.filter((c) => c !== i) : [...progress.checks, i],
    });

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(path.tutorPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the prompt stays visible for manual copying.
    }
  };

  const done = steps.filter((s) => progress.steps.includes(s.url)).length;
  const pct = steps.length ? Math.round((done / steps.length) * 100) : 0;

  return (
    <>
      {/* Steps */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Steps
          </h2>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {done} of {steps.length} done
          </span>
        </div>
        <div
          className="h-1.5 rounded-full mb-5 overflow-hidden"
          style={{ background: "var(--bg-hover)" }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Path progress"
        >
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: "linear-gradient(90deg, #6366f1, #8b5cf6)" }}
          />
        </div>

        <ol className="space-y-3">
          {steps.map((step, i) => {
            const checked = progress.steps.includes(step.url);
            return (
              <li
                key={step.url}
                className="flex gap-3 p-4 rounded-xl"
                style={{
                  background: "var(--bg-card)",
                  border: `1px solid ${checked ? "rgba(99,102,241,0.4)" : "var(--border)"}`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleStep(step.url)}
                  aria-pressed={checked}
                  aria-label={`Mark step ${i + 1} as ${checked ? "not done" : "done"}`}
                  className="self-start p-3 -m-3"
                >
                  <Checkbox checked={checked} />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold mb-1" style={{ color: "#818cf8" }}>
                    Step {i + 1}
                  </div>
                  <a
                    href={step.resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium hover:underline break-words"
                    style={{ color: "var(--text-primary)", opacity: checked ? 0.7 : 1 }}
                  >
                    {step.resource.title} ↗
                  </a>
                  {step.resource.description && (
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {step.resource.description}
                    </p>
                  )}
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    <strong style={{ color: "var(--text-primary)" }}>Focus: </strong>
                    {step.focus}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Project */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
          Project
        </h2>
        <div className="p-5 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            {path.project.brief}
          </p>
          <div className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
            You&apos;re done when
          </div>
          <ul className="space-y-2">
            {path.project.checks.map((check, i) => {
              const checked = progress.checks.includes(i);
              return (
                <li key={check}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(i)}
                    aria-pressed={checked}
                    className="flex items-center gap-3 text-left text-sm w-full min-h-11 py-1"
                    style={{ color: checked ? "var(--text-muted)" : "var(--text-secondary)" }}
                  >
                    <Checkbox checked={checked} />
                    <span className={checked ? "line-through" : ""}>{check}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tutor prompt */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Learn with an AI tutor
          </h2>
          <button
            type="button"
            onClick={copyPrompt}
            className="px-3 py-1.5 rounded-lg text-xs font-medium shrink-0"
            style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)", color: "#fff" }}
          >
            {copied ? "Copied ✓" : "Copy prompt"}
          </button>
        </div>
        <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>
          Paste this into Claude, ChatGPT, Gemini or a local model to get tutored through this path.
        </p>
        <pre
          className="p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap break-words"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border)",
            color: "var(--text-secondary)",
            fontFamily: "inherit",
          }}
        >
          {path.tutorPrompt}
        </pre>
      </section>
    </>
  );
}
