import { describe, expect, it } from "vitest";
import { paths, findResource, getPath, formatHours } from "@/data/paths";

describe("learning paths data", () => {
  it("has paths", () => {
    expect(paths.length).toBeGreaterThan(0);
  });

  it("has unique, kebab-case ids", () => {
    const ids = paths.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("only links to resources that exist in the catalogue", () => {
    for (const p of paths)
      for (const step of p.steps) {
        expect(findResource(step.url), `${p.id}: ${step.url}`).toBeDefined();
      }
  });

  it("has no repeated steps within a path", () => {
    for (const p of paths) {
      const urls = p.steps.map((s) => s.url);
      expect(new Set(urls).size, p.id).toBe(urls.length);
    }
  });

  it("only lists prerequisites that are other existing paths", () => {
    for (const p of paths)
      for (const pre of p.prerequisites) {
        expect(pre, p.id).not.toBe(p.id);
        expect(getPath(pre), `${p.id} -> ${pre}`).toBeDefined();
      }
  });

  it("has no circular prerequisites", () => {
    const visit = (id: string, seen: string[]): void => {
      expect(seen, `cycle: ${[...seen, id].join(" -> ")}`).not.toContain(id);
      for (const pre of getPath(id)?.prerequisites ?? []) visit(pre, [...seen, id]);
    };
    for (const p of paths) visit(p.id, []);
  });

  it("gives every path its content", () => {
    for (const p of paths) {
      for (const field of [p.title, p.icon, p.question, p.summary, p.project.brief, p.tutorPrompt])
        expect(field.trim(), p.id).not.toBe("");
      expect(p.steps.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.project.checks.length, p.id).toBeGreaterThan(0);
      for (const s of p.steps) expect(s.focus.trim(), `${p.id}: ${s.url}`).not.toBe("");
      const [min, max] = p.hours;
      expect(min, p.id).toBeGreaterThan(0);
      expect(max, p.id).toBeGreaterThanOrEqual(min);
    }
  });
});

describe("formatHours", () => {
  it("formats a range and a single value", () => {
    expect(formatHours([3, 5])).toBe("3–5 h");
    expect(formatHours([2, 2])).toBe("2 h");
  });
});
