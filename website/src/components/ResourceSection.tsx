"use client";

import { Section, Resource } from "@/data/resources";
import { formatSource } from "@/data/source";

function badgeStyle(badge: string) {
  const tone =
    badge === "Easy" || badge === "Beginner"
      ? "ok"
      : badge === "Medium" || badge === "Intermediate"
        ? "warn"
        : badge === "Hard" || badge === "Advanced"
          ? "danger"
          : "neutral";
  return {
    background: `var(--badge-${tone}-bg)`,
    color: `var(--badge-${tone}-fg)`,
    border: `1px solid var(--badge-${tone}-border)`,
  };
}

export function ResourceLink({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      title={resource.description}
      className="group flex flex-col h-full px-4 py-3 rounded-lg transition-colors"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--bg-hover)";
        e.currentTarget.style.borderColor = "var(--accent)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--bg-card)";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="text-sm font-semibold leading-snug group-hover:underline"
          style={{ color: "var(--text-primary)" }}
        >
          {resource.title}
        </span>
        {resource.badge && (
          <span
            className="text-xs px-1.5 py-0.5 rounded-md font-medium shrink-0"
            style={badgeStyle(resource.badge)}
          >
            {resource.badge}
          </span>
        )}
      </div>
      {resource.description && (
        <p className="text-xs mt-1 leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
          {resource.description}
        </p>
      )}
      <p className="text-xs mt-auto pt-2 truncate" style={{ color: "var(--text-muted)" }}>
        {formatSource(resource.url)}
        <span aria-hidden> ↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </p>
    </a>
  );
}

interface Props {
  section: Section;
  searchQuery: string;
  /** Show only resources marked NEW. */
  newOnly?: boolean;
}

function matchesSearch(resource: Resource, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    resource.title.toLowerCase().includes(q) ||
    (resource.description?.toLowerCase().includes(q) ?? false) ||
    (resource.badge?.toLowerCase().includes(q) ?? false)
  );
}

export default function ResourceSection({ section, searchQuery, newOnly = false }: Props) {
  const keep = (r: Resource) => matchesSearch(r, searchQuery) && (!newOnly || r.badge === "NEW");
  const filtered = {
    resources: (section.resources ?? []).filter(keep),
    subsections: (section.subsections ?? [])
      .map((sub) => ({ ...sub, resources: sub.resources.filter(keep) }))
      .filter((sub) => sub.resources.length > 0),
  };

  const totalVisible =
    filtered.resources.length +
    filtered.subsections.reduce((a, s) => a + s.resources.length, 0);

  if ((searchQuery || newOnly) && totalVisible === 0) return null;

  return (
    <section id={section.id} className="mb-14">
      <div className="flex items-baseline justify-between gap-3 mb-4 pb-2 border-b" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
          {section.title}
        </h2>
        <span className="text-sm shrink-0 tabular-nums" style={{ color: "var(--text-muted)" }}>
          {totalVisible} {totalVisible === 1 ? "resource" : "resources"}
        </span>
      </div>

      {filtered.resources.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-6">
          {filtered.resources.map((resource) => (
            <ResourceLink key={resource.url} resource={resource} />
          ))}
        </div>
      )}

      {filtered.subsections.map((sub) => (
        <div key={sub.heading} className="mb-6">
          <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>
            {sub.heading}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sub.resources.map((resource) => (
              <ResourceLink key={resource.url} resource={resource} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
