"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ResourceSection from "@/components/ResourceSection";
import { sections } from "@/data/resources";
import { paths } from "@/data/paths";
import visitorCount from "@/data/visitor-count.json";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const totalResources = sections.reduce(
    (acc, s) =>
      acc +
      (s.resources?.length ?? 0) +
      (s.subsections?.reduce((a, sub) => a + sub.resources.length, 0) ?? 0),
    0
  );

  const totalGithubVisitors = visitorCount.count;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <Header onSearch={handleSearch} />

      <div className="max-w-screen-2xl mx-auto flex">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 md:px-8 py-8">
          {/* Hero */}
          {!searchQuery && (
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
              <p className="text-sm mb-7 tabular-nums" style={{ color: "var(--text-muted)" }}>
                <strong style={{ color: "var(--text-secondary)" }}>{sections.length}</strong> sections ·{" "}
                <strong style={{ color: "var(--text-secondary)" }}>{totalResources}+</strong> curated resources ·{" "}
                <strong style={{ color: "var(--text-secondary)" }}>{totalGithubVisitors.toLocaleString()}+</strong>{" "}
                GitHub visitors
              </p>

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
          {searchQuery && (
            <div className="mb-6 flex items-center gap-3">
              <span style={{ color: "var(--text-secondary)" }}>
                Results for{" "}
                <strong style={{ color: "var(--text-primary)" }}>
                  &quot;{searchQuery}&quot;
                </strong>
              </span>
            </div>
          )}

          {/* Sections */}
          {sections.map((section) => (
            <ResourceSection
              key={section.id}
              section={section}
              searchQuery={searchQuery}
            />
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
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
