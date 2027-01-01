import type { Resource, Section } from "@/data/resources";

/** Lowercased words of a query; every one of them has to match. */
function words(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

export function countResources(section: Section): number {
  return (
    (section.resources?.length ?? 0) +
    (section.subsections ?? []).reduce((n, sub) => n + sub.resources.length, 0)
  );
}

/**
 * Keeps the resources that contain every word of the query, in any order,
 * across their title, description, badge, and section and subsection names.
 * Sections with nothing left are dropped. A blank query returns everything.
 */
export function filterSections(sections: Section[], query: string): Section[] {
  const terms = words(query);
  if (terms.length === 0) return sections;

  const keep = (resources: Resource[], ...headings: string[]) =>
    resources.filter((r) => {
      const text = [r.title, r.description, r.badge, ...headings].join("\n").toLowerCase();
      return terms.every((t) => text.includes(t));
    });

  return sections
    .map((s) => ({
      ...s,
      resources: keep(s.resources ?? [], s.title),
      subsections: (s.subsections ?? [])
        .map((sub) => ({ ...sub, resources: keep(sub.resources, s.title, sub.heading) }))
        .filter((sub) => sub.resources.length > 0),
    }))
    .filter((s) => countResources(s) > 0);
}
