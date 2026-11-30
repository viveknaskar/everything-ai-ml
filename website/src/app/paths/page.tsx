import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { levelStyle } from "@/components/levelStyle";
import { paths, getPath, formatHours } from "@/data/paths";

const SITE_URL = "https://everythingaiml.thedeveloperstory.com";

export const metadata: Metadata = {
  title: "Learning Paths – Everything AI/ML",
  description:
    "Free, guided AI learning paths: how LLMs work, prompting, everyday AI tools, data analysis, local models, AI agents and coding agents. Each path has steps, a project and an AI tutor prompt.",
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

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        <div
          className="mb-10 p-6 rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 50%, rgba(59,130,246,0.06) 100%)",
            border: "1px solid rgba(99,102,241,0.2)",
          }}
        >
          <h1
            className="text-2xl md:text-3xl font-bold mb-2"
            style={{
              background: "linear-gradient(90deg, #e2e8f0 0%, #818cf8 60%, #a78bfa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Learning Paths
          </h1>
          <p className="text-sm md:text-base mb-3" style={{ color: "var(--text-secondary)" }}>
            Not sure where to start? Each path is a short, ordered route through free resources from the catalogue,
            with what to focus on at each step, a small project to prove you&apos;ve got it, and a prompt to learn with
            an AI tutor.
          </p>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {paths.length} paths · free to follow · your progress is saved in this browser
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {paths.map((path) => (
            <Link
              key={path.id}
              href={`/paths/${path.id}`}
              className="group block p-5 rounded-xl transition-all hover:-translate-y-0.5"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl leading-none" aria-hidden>
                  {path.icon}
                </span>
                <div className="min-w-0">
                  <h2
                    className="text-base font-semibold leading-snug group-hover:underline"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {path.title}
                  </h2>
                  <p className="text-sm italic mt-1" style={{ color: "var(--text-secondary)" }}>
                    “{path.question}”
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                {path.summary}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                <span className="px-1.5 py-0.5 rounded-md font-medium" style={levelStyle(path.level)}>
                  {path.level}
                </span>
                <span>⏱ {formatHours(path.hours)}</span>
                <span>· {path.steps.length} steps</span>
                {path.prerequisites.length > 0 && (
                  <span>
                    · after {path.prerequisites.map((id) => getPath(id)?.title ?? id).join(", ")}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>

        <footer
          className="mt-16 pt-6 border-t text-center text-sm"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <Link href="/" className="hover:underline" style={{ color: "#818cf8" }}>
            ← Browse all resources
          </Link>
        </footer>
      </main>
    </div>
  );
}
