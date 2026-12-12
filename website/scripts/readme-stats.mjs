/**
 * Counts table for the README header, generated from resources.ts by
 * generate-readme.mjs into the AUTOGEN-STATS region.
 */

export const STATS_START =
  "<!-- AUTOGEN-STATS:START — generated from website/src/data/resources.ts via `npm run gen:readme` -->";
export const STATS_END = "<!-- AUTOGEN-STATS:END -->";

function isGithubRepo(url) {
  try {
    const { hostname, pathname } = new URL(url);
    return hostname === "github.com" && pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}

export function computeStats(sections) {
  const subsections = sections.flatMap((s) => s.subsections ?? []);
  const resources = [
    ...sections.flatMap((s) => s.resources ?? []),
    ...subsections.flatMap((sub) => sub.resources),
  ];
  return {
    sections: sections.length,
    subsections: subsections.length,
    resources: resources.length,
    newResources: resources.filter((r) => r.badge === "NEW").length,
    githubRepos: resources.filter((r) => isGithubRepo(r.url)).length,
  };
}

export function renderStats(stats) {
  const rows = [
    ["Sections", stats.sections],
    ["Subsections", stats.subsections],
    ["Resources", stats.resources],
    ["New (marked NEW)", stats.newResources],
    ["GitHub repos", stats.githubRepos],
  ];
  return [
    STATS_START,
    "",
    '<div align="center">',
    "",
    "| Included | Count |",
    "| --- | ---: |",
    ...rows.map(([label, n]) => `| ${label} | ${n} |`),
    "",
    "</div>",
    "",
    STATS_END,
  ].join("\n");
}

export function spliceRegion(readme, start, end, generated) {
  const startIdx = readme.indexOf(start);
  const endIdx = readme.indexOf(end);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error(
      `README.md is missing markers. Add these lines around the region:\n${start}\n${end}`
    );
  }
  return readme.slice(0, startIdx) + generated + readme.slice(endIdx + end.length);
}
