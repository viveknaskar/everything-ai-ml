import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import PathCardProgress from "@/components/PathCardProgress";
import { levelStyle } from "@/components/levelStyle";
import { paths, getPath, formatHours } from "@/data/paths";

const SITE_URL = "https://everythingaiml.thedeveloperstory.com";

export const metadata: Metadata = {
  title: "Learning Paths – Everything AI/ML",
  description:
    "Free, guided AI learning paths: how LLMs work, prompting, everyday AI tools, research, data analysis, automation, local models, AI agents, web development and coding agents. Each path has steps, a project and an AI tutor prompt.",
  alternates: { canonical: `${SITE_URL}/paths` },
  openGraph: {
    title: "Learning Paths – Everything AI/ML",
    description: "Guided, free AI learning paths with steps, a project and an AI tutor prompt.",
    url: `${SITE_URL}/paths`,
  },
};

export default function PathsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <Header />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        <header className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>
            Everything AI/ML · {paths.length} learning paths
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--text-primary)" }}>
            Pick a question. Follow the line.
          </h1>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Each path is a short route through free resources from the catalogue. Every stop says what to focus on,
            there&apos;s a small project at the end to prove you&apos;ve got it, and a prompt to learn with an AI
            tutor. Your progress is saved in this browser.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {paths.map((path) => (
            <Link
              key={path.id}
              href={`/paths/${path.id}`}
              className="group flex flex-col p-5 rounded-xl transition-all hover:-translate-y-0.5"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <p className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
                <span aria-hidden className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: path.color }} />
                {path.title}
              </p>
              <h2
                className="text-lg font-semibold leading-snug mb-2 group-hover:underline"
                style={{ color: "var(--text-primary)" }}
              >
                {path.question}
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                {path.summary}
              </p>
              <div className="mt-auto">
                <PathCardProgress id={path.id} color={path.color} stepUrls={path.steps.map((s) => s.url)} />
                <div className="flex flex-wrap items-center gap-2 text-xs mt-3" style={{ color: "var(--text-muted)" }}>
                  <span className="px-1.5 py-0.5 rounded-md font-medium" style={levelStyle(path.level)}>
                    {path.level}
                  </span>
                  <span>about {formatHours(path.hours)}</span>
                  {path.prerequisites.length > 0 && (
                    <span>· after {path.prerequisites.map((id) => getPath(id)?.title ?? id).join(", ")}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <footer
          className="mt-16 pt-6 border-t text-center text-sm"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <Link href="/" className="hover:underline" style={{ color: "var(--accent-text)" }}>
            ← Browse all resources
          </Link>
        </footer>
      </main>
    </div>
  );
}
