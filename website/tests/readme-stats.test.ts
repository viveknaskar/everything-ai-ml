import { describe, expect, it } from "vitest";
import { sections } from "@/data/resources";
import {
  STATS_START,
  STATS_END,
  computeStats,
  renderStats,
  renderIndex,
  SITE_URL,
  spliceRegion,
} from "../scripts/readme-stats.mjs";

const fixture = [
  {
    id: "only-subs",
    title: "Only Subsections",
    subsections: [
      {
        heading: "Sub",
        resources: [
          { title: "A", url: "https://github.com/a/b" },
          { title: "B", url: "https://github.com/a" },
        ],
      },
    ],
  },
  {
    id: "flat",
    title: "Flat",
    resources: [
      { title: "C", url: "https://example.com", badge: "NEW" },
      { title: "D", url: "https://example.com/d" },
      { title: "E", url: "https://example.com/e" },
    ],
  },
];

describe("computeStats", () => {
  it("counts sections, subsections, resources, NEW badges and GitHub repos", () => {
    expect(computeStats(fixture)).toEqual({
      sections: 2,
      subsections: 1,
      resources: 5,
      newResources: 1,
      githubRepos: 1,
    });
  });

  it("counts the real data", () => {
    const stats = computeStats(sections);
    expect(stats.sections).toBe(33);
    expect(stats.resources).toBeGreaterThan(0);
  });
});

describe("renderStats", () => {
  it("wraps a counts table in the stats markers", () => {
    const out = renderStats(computeStats(fixture));
    expect(out.startsWith(STATS_START)).toBe(true);
    expect(out.endsWith(STATS_END)).toBe(true);
    expect(out).toContain("| Resources | 5 |");
  });
});

describe("spliceRegion", () => {
  it("replaces the marked region", () => {
    expect(spliceRegion("a<S>x<E>b", "<S>", "<E>", "<S>y<E>")).toBe("a<S>y<E>b");
  });

  it("throws naming both markers when they are missing", () => {
    expect(() => spliceRegion("no markers", "<S>", "<E>", "z")).toThrow(
      /<S>[\s\S]*<E>/
    );
  });
});

describe("README star-history links", () => {
  it("use the #owner/repo&Date page, which exists for unranked repos", async () => {
    const { readFileSync } = await import("node:fs");
    const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
    const links = readme.match(/href="https:\/\/www\.star-history\.com\/[^"]*"/g) ?? [];
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toContain("/#viveknaskar/everything-ai-ml&Date");
  });
});

describe("renderIndex", () => {
  it("lists each section with its resource count and a link to it on the site", () => {
    const out = renderIndex(fixture);
    expect(out).toContain("| Topic | Resources |");
    expect(out).toContain(`| [Only Subsections](${SITE_URL}#only-subs) | 2 |`);
    expect(out).toContain(`| [Flat](${SITE_URL}#flat) | 3 |`);
  });

  it("has one row per real section", () => {
    const rows = renderIndex(sections)
      .split("\n")
      .filter((line) => line.startsWith("| ["));
    expect(rows).toHaveLength(sections.length);
  });

  it("does not list individual resources", () => {
    expect(renderIndex(fixture)).not.toContain("example.com");
  });
});
