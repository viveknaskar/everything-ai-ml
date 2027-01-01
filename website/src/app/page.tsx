"use client";

import { useState, useCallback, useMemo } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ResourceSection from "@/components/ResourceSection";
import PageViews from "@/components/PageViews";
import { sections } from "@/data/resources";
import { countResources, filterSections } from "@/data/search";
import { paths } from "@/data/paths";
import visitorCount from "@/data/visitor-count.json";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const isSearching = searchQuery.trim() !== "";
  const visibleSections = useMemo(() => filterSections(sections, searchQuery), [searchQuery]);
  const visibleCount = visibleSections.reduce((n, s) => n + countResources(s), 0);
  const totalResources = sections.reduce((n, s) => n + countResources(s), 0);

  const totalGithubVisitors = visitorCount.count;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <Header onSearch={handleSearch} />

      <div className="max-w-screen-2xl mx-auto flex">
        <Sidebar visibleSections={visibleSections} />

        <main className="flex-1 min-w-0 px-4 md:px-8 py-8">
          {/* Hero */}
          {!isSearching && (
            <div
              className="mb-10 p-6 md:p-8 rounded-2xl"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>
                Open source · Free resources · Actively maintained
              </p>
              <h1
                className="text-3xl md:text-4xl font-bold tracking-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                Everything AI/ML
              </h1>
              <p className="text-base max-w-2xl mb-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                A curated cheatsheet of learning resources for Generative AI, Machine Learning, Agentic AI, Prompt
                Engineering, RAG, Fine-tuning, MLOps, and more.
              </p>
              <p className="text-sm mb-5 tabular-nums" style={{ color: "var(--text-muted)" }}>
                <strong style={{ color: "var(--text-secondary)" }}>{sections.length}</strong> sections ·{" "}
                <strong style={{ color: "var(--text-secondary)" }}>{totalResources}+</strong> curated resources ·{" "}
                <strong style={{ color: "var(--text-secondary)" }}>{totalGithubVisitors.toLocaleString()}+</strong>{" "}
                GitHub visitors
                <PageViews />
              </p>

              <div className="flex flex-wrap gap-2.5 mb-7">
                <a
                  href="https://buymeacoffee.com/viveknaskar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-9 rounded-lg text-[13px] font-semibold transition-all hover:brightness-95 hover:-translate-y-px"
                  style={{ background: "#FFDD00", color: "#1a1a1a" }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h1a4 4 0 010 8h-1M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
                  </svg>
                  Buy me a coffee
                </a>
                <a
                  href="https://github.com/viveknaskar/everything-ai-ml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 min-h-9 rounded-lg text-[13px] font-semibold transition-all hover:-translate-y-px"
                  style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.48 3.5a.56.56 0 011.04 0l2.13 5.11a.56.56 0 00.48.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 00-.18.56l1.28 5.39a.56.56 0 01-.84.61l-4.73-2.89a.56.56 0 00-.59 0l-4.73 2.89a.56.56 0 01-.84-.61l1.28-5.39a.56.56 0 00-.18-.56l-4.2-3.6a.56.56 0 01.32-.99l5.52-.44a.56.56 0 00.48-.35L11.48 3.5z" />
                  </svg>
                  Star on GitHub
                </a>
              </div>

              <div className="pt-6 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                    Not sure where to start? Follow a learning path.
                  </h2>
                  <a
                    href={`${basePath}/paths`}
                    className="text-sm font-medium hover:underline"
                    style={{ color: "var(--accent-text)" }}
                  >
                    All {paths.length} guided learning paths →
                  </a>
                </div>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {paths.map((path) => (
                    <li key={path.id}>
                      <a
                        href={`${basePath}/paths/${path.id}`}
                        className="flex items-center gap-3 px-3 min-h-11 rounded-lg text-sm transition-colors hover:underline"
                        style={{
                          background: "var(--bg-primary)",
                          border: "1px solid var(--border)",
                          borderLeft: `4px solid ${path.color}`,
                          color: "var(--text-secondary)",
                        }}
                      >
                        {path.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Search result header */}
          {/* Always rendered, so screen readers announce it when it changes */}
          <div role="status" className={isSearching ? "mb-6" : undefined} style={{ color: "var(--text-secondary)" }}>
            {isSearching && (
              <>
                {visibleCount === 0 ? "No results" : `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`} for{" "}
                <strong style={{ color: "var(--text-primary)" }}>&quot;{searchQuery.trim()}&quot;</strong>
              </>
            )}
          </div>
          {visibleCount === 0 && (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Try fewer or shorter words, or{" "}
              <a
                href="https://github.com/viveknaskar/everything-ai-ml/issues/new/choose"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
                style={{ color: "var(--accent-text)" }}
              >
                suggest a resource
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          )}

          {/* Sections */}
          {visibleSections.map((section) => (
            <ResourceSection key={section.id} section={section} />
          ))}

          {/* Footer */}
          <footer
            className="mt-16 pt-6 border-t text-center text-sm"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <p className="mb-2">
              Built with ❤️ by{" "}
              <a
                href="https://github.com/viveknaskar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                Vivek Naskar
              </a>
            </p>
            <p>
              Stay updated →{" "}
              <a
                href="https://savvymonk.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                SavvyMonk Newsletter
              </a>
              {" · "}
              <a
                href="https://www.youtube.com/@thedeveloperstory"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                YouTube
              </a>
              {" · "}
              <a
                href="https://github.com/viveknaskar/everything-ai-ml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                GitHub
              </a>
              {" · "}
              <a
                href="https://github.com/viveknaskar/everything-ai-ml/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                Contribute
              </a>
              {" · "}
              <a
                href="https://github.com/viveknaskar/everything-ai-ml/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                MIT License
              </a>
              {" · "}
              <a
                href="https://buymeacoffee.com/viveknaskar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--accent-text)" }}
              >
                ☕ Buy me a coffee
              </a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
