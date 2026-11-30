import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import PathProgress, { type ResolvedStep } from "@/components/PathProgress";
import { levelStyle } from "@/components/levelStyle";
import { paths, getPath, findResource, formatHours } from "@/data/paths";

const SITE_URL = "https://everythingaiml.thedeveloperstory.com";

type Params = { id: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return paths.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const path = getPath(id);
  if (!path) return {};
  const title = `${path.title} – Learning Path – Everything AI/ML`;
  return {
    title,
    description: path.summary,
    alternates: { canonical: `${SITE_URL}/paths/${path.id}` },
    openGraph: { title, description: path.summary, url: `${SITE_URL}/paths/${path.id}` },
  };
}

export default async function PathPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const path = getPath(id);
  if (!path) notFound();

  const steps: ResolvedStep[] = path.steps.flatMap((step) => {
    const resource = findResource(step.url);
    return resource ? [{ ...step, resource }] : [];
  });

  const index = paths.findIndex((p) => p.id === path.id);
  const next = paths[index + 1];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <Header />
      {/* The path's line, running across the top of the page */}
      <div aria-hidden className="h-1.5" style={{ background: path.color }} />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <Link href="/paths" className="text-sm hover:underline" style={{ color: "var(--accent-text)" }}>
          ← All learning paths
        </Link>

        <header className="mt-6 mb-10">
          <p className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>
            <span aria-hidden className="w-3 h-3 rounded-full shrink-0" style={{ background: path.color }} />
            <span>
              <span className="sr-only">Learning path: </span>
              {path.title}
            </span>
          </p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            {path.question}
          </h1>
          <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            {path.summary}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <span className="px-1.5 py-0.5 rounded-md font-medium" style={levelStyle(path.level)}>
              {path.level}
            </span>
            <span>about {formatHours(path.hours)}</span>
            <span>· {steps.length} stops</span>
          </div>
          {path.prerequisites.length > 0 && (
            <p className="text-sm mt-3" style={{ color: "var(--text-muted)" }}>
              Helps to do first:{" "}
              {path.prerequisites.map((pid, i) => {
                const pre = getPath(pid);
                return (
                  <span key={pid}>
                    {i > 0 && ", "}
                    <Link href={`/paths/${pid}`} className="hover:underline" style={{ color: "var(--accent-text)" }}>
                      {pre?.title ?? pid}
                    </Link>
                  </span>
                );
              })}
            </p>
          )}
        </header>

        <PathProgress path={path} steps={steps} />

        <footer
          className="pt-6 border-t flex flex-wrap justify-between gap-4 text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          <Link href="/paths" className="hover:underline" style={{ color: "var(--accent-text)" }}>
            ← All learning paths
          </Link>
          {next && (
            <Link
              href={`/paths/${next.id}`}
              className="flex items-center gap-2 hover:underline"
              style={{ color: "var(--accent-text)" }}
            >
              <span aria-hidden className="w-2.5 h-2.5 rounded-full" style={{ background: next.color }} />
              Next: {next.title} →
            </Link>
          )}
        </footer>
      </main>
    </div>
  );
}
