import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { paths } from "@/data/paths";

const SITE = "https://everythingaiml.thedeveloperstory.com";

describe("robots", () => {
  it("allows all crawlers and points at the sitemap", () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toBe(`${SITE}/sitemap.xml`);
  });
});

describe("sitemap", () => {
  it("lists the home page first with top priority", () => {
    const entries = sitemap();
    expect(entries[0].url).toBe(SITE);
    expect(entries[0].priority).toBe(1);
    expect(entries[0].lastModified).toBeInstanceOf(Date);
  });

  it("lists the learning paths index and every path", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${SITE}/paths`);
    for (const p of paths) expect(urls).toContain(`${SITE}/paths/${p.id}`);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
