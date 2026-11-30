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

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <Link href="/paths" className="text-sm hover:underline" style={{ color: "#818cf8" }}>
          ← All learning paths
        </Link>

        <header className="mt-4 mb-8">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl leading-none" aria-hidden>
              {path.icon}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold leading-tight" style={{ color: "var(--text-primary)" }}>
              {path.title}
            </h1>
          </div>
          <p className="text-base italic mb-3" style={{ color: "var(--text-secondary)" }}>
            “{path.question}”
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            {path.summary}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <span className="px-1.5 py-0.5 rounded-md font-medium" style={levelStyle(path.level)}>
              {path.level}
            </span>
            <span>⏱ about {formatHours(path.hours)}</span>
            <span>· {steps.length} steps</span>
          </div>
          {path.prerequisites.length > 0 && (
            <p className="text-sm mt-3" style={{ color: "var(--text-muted)" }}>
              Helps to do first:{" "}
              {path.prerequisites.map((pid, i) => {
                const pre = getPath(pid);
                return (
                  <span key={pid}>
                    {i > 0 && ", "}
                    <Link href={`/paths/${pid}`} className="hover:underline" style={{ color: "#818cf8" }}>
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
          <Link href="/paths" className="hover:underline" style={{ color: "#818cf8" }}>
            ← All learning paths
          </Link>
          {next && (
            <Link href={`/paths/${next.id}`} className="hover:underline" style={{ color: "#818cf8" }}>
              Next: {next.title} →
            </Link>
          )}
        </footer>
      </main>
    </div>
  );
}
