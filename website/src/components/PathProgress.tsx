"use client";

import { useEffect, useState } from "react";
import type { LearningPath } from "@/data/paths";
import type { Resource } from "@/data/resources";
import RouteLine from "@/components/RouteLine";
import { loadProgress, saveProgress, type Progress } from "@/components/pathStorage";

function CheckIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="#fff" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className="w-5 h-5 shrink-0 rounded-md flex items-center justify-center transition-colors"
      style={{
        border: `1.5px solid ${checked ? "var(--accent)" : "var(--border-strong)"}`,
        background: checked ? "var(--accent)" : "transparent",
      }}
    >
      {checked && <CheckIcon />}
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

  const doneFlags = steps.map((s) => progress.steps.includes(s.url));
  const done = doneFlags.filter(Boolean).length;
  const pct = steps.length ? Math.round((done / steps.length) * 100) : 0;

  return (
    <>
      {/* Steps */}
      <section className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            The route
          </h2>
          <span className="text-xs tabular-nums" style={{ color: "var(--text-muted)" }}>
            {done} of {steps.length} done
          </span>
        </div>
        <div
          className="mb-8"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Path progress: ${done} of ${steps.length} steps done`}
        >
          <RouteLine color={path.color} done={doneFlags} />
        </div>

        <ol>
          {steps.map((step, i) => {
            const checked = doneFlags[i];
            const isLast = i === steps.length - 1;
            const segmentDone = checked && (doneFlags[i + 1] ?? false);
            return (
              <li key={step.url} className="relative flex gap-4 pb-6">
                {/* The line down to the next stop */}
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute w-1 rounded-full"
                    style={{
                      left: 20,
                      top: 34,
                      bottom: -12,
                      background: path.color,
                      opacity: segmentDone ? 1 : 0.35,
                    }}
                  />
                )}
                {/* The stop: a 44px target around a 24px circle */}
                <button
                  type="button"
                  onClick={() => toggleStep(step.url)}
                  aria-pressed={checked}
                  aria-label={`Mark step ${i + 1} as ${checked ? "not done" : "done"}`}
                  className="relative w-11 h-11 shrink-0 flex items-center justify-center rounded-full"
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                    style={{
                      border: `3px solid ${path.color}`,
                      background: checked ? path.color : "var(--bg-primary)",
                    }}
                  >
                    {checked && <CheckIcon className="w-3 h-3" />}
                  </span>
                </button>

                <div className="flex-1 min-w-0 pt-2">
                  <div className="text-xs font-semibold mb-1 tabular-nums" style={{ color: "var(--text-muted)" }}>
                    Stop {i + 1}
                  </div>
                  <a
                    href={step.resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold hover:underline break-words"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {step.resource.title}
                    <span aria-hidden> ↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {step.focus}
                  </p>
                  {step.resource.description && (
                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {step.resource.description}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Project */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
          Project
        </h2>
        <div
          className="p-5 rounded-xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderLeft: `4px solid ${path.color}` }}
        >
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            {path.project.brief}
          </p>
          <div className="text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
            You&apos;re done when
          </div>
          <ul>
            {path.project.checks.map((check, i) => {
              const isChecked = progress.checks.includes(i);
              return (
                <li key={check}>
                  <button
                    type="button"
                    onClick={() => toggleCheck(i)}
                    aria-pressed={isChecked}
                    className="flex items-center gap-3 text-left text-sm w-full min-h-11 py-1"
                    style={{ color: isChecked ? "var(--text-muted)" : "var(--text-secondary)" }}
                  >
                    <Checkbox checked={isChecked} />
                    <span className={isChecked ? "line-through" : ""}>{check}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tutor prompt */}
      <section className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Learn with an AI tutor
          </h2>
          <button
            type="button"
            onClick={copyPrompt}
            className="px-4 min-h-11 rounded-lg text-sm font-medium shrink-0 transition-colors"
            style={{ background: "var(--button-bg)", color: "var(--on-accent)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--button-bg-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--button-bg)")}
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
