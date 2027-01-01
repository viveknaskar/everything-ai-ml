import { describe, expect, it } from "vitest";
import { sections as catalogue, type Section } from "@/data/resources";
import { countResources, filterSections } from "@/data/search";

const sections: Section[] = [
  {
    id: "rag",
    title: "Retrieval",
    resources: [
      { title: "LangChain basics", url: "https://a.test", description: "Build a RAG app" },
      { title: "Vector stores", url: "https://b.test", badge: "NEW" },
    ],
  },
  {
    id: "practice",
    title: "Practice Problems",
    subsections: [
      { heading: "Easy", resources: [{ title: "Titanic", url: "https://c.test" }] },
      { heading: "Hard", resources: [{ title: "Go engine", url: "https://d.test" }] },
    ],
  },
];

const urls = (q: string) =>
  filterSections(sections, q).flatMap((s) => [
    ...(s.resources ?? []).map((r) => r.url),
    ...(s.subsections ?? []).flatMap((sub) => sub.resources.map((r) => r.url)),
  ]);

describe("filterSections", () => {
  it("returns everything for a blank query", () => {
    expect(filterSections(sections, "")).toBe(sections);
    expect(filterSections(sections, "   ")).toBe(sections);
  });

  it("matches words in any order, ignoring case and extra spaces", () => {
    expect(urls("rag langchain")).toEqual(["https://a.test"]);
    expect(urls("  LANGCHAIN   rag ")).toEqual(["https://a.test"]);
  });

  it("needs every word to match", () => {
    expect(urls("langchain titanic")).toEqual([]);
  });

  it("matches section and subsection names", () => {
    expect(urls("retrieval")).toEqual(["https://a.test", "https://b.test"]);
    expect(urls("practice hard")).toEqual(["https://d.test"]);
  });

  it("drops sections and subsections with no matches", () => {
    const [only, ...rest] = filterSections(sections, "titanic");
    expect(rest).toEqual([]);
    expect(only.subsections?.map((s) => s.heading)).toEqual(["Easy"]);
  });

  it("finds every catalogue section by its full title", () => {
    for (const s of catalogue) {
      const hit = filterSections(catalogue, s.title).find((f) => f.id === s.id);
      expect(hit && countResources(hit), s.id).toBe(countResources(s));
    }
  });
});
