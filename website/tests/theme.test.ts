import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contrast } from "./contrast";

const css = readFileSync(join(__dirname, "..", "src", "app", "globals.css"), "utf8");

/** Reads the hex custom properties from the first :root block after `marker`. */
function tokens(marker: string): Record<string, string> {
  const start = css.indexOf(marker);
  const block = css.slice(css.indexOf(":root {", start), css.indexOf("}", css.indexOf(":root {", start)));
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) out[m[1]] = m[2];
  return out;
}

const themes = {
  dark: tokens("@tailwind utilities;"),
  light: tokens("@media (prefers-color-scheme: light)"),
};

describe.each(Object.entries(themes))("%s theme", (_name, t) => {
  it("defines the core tokens", () => {
    for (const key of ["bg-primary", "bg-card", "text-primary", "text-secondary", "text-muted", "accent-text", "button-bg"])
      expect(t[key], key).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it.each(["text-primary", "text-secondary", "text-muted", "accent-text"])(
    "%s meets 4.5:1 on cards and the page background",
    (key) => {
      expect(contrast(t[key], t["bg-card"])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t[key], t["bg-primary"])).toBeGreaterThanOrEqual(4.5);
    }
  );

  it("gives white button text at least 4.5:1", () => {
    expect(contrast("#ffffff", t["button-bg"])).toBeGreaterThanOrEqual(4.5);
    if (t["button-bg-hover"]) expect(contrast("#ffffff", t["button-bg-hover"])).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps unticked stops and checkboxes at 3:1 against cards", () => {
    expect(contrast(t["border-strong"], t["bg-card"])).toBeGreaterThanOrEqual(3);
  });
});

describe("light theme badges", () => {
  it.each(["ok", "warn", "danger", "neutral"])("%s badge text meets 4.5:1 on its background", (tone) => {
    const t = themes.light;
    expect(contrast(t[`badge-${tone}-fg`], t[`badge-${tone}-bg`])).toBeGreaterThanOrEqual(4.5);
  });
});
