import type { PathLevel } from "@/data/paths";

// Same tokens as the Beginner/Intermediate/Advanced badges in ResourceSection.
export function levelStyle(level: PathLevel) {
  const tone = level === "Beginner" ? "ok" : level === "Intermediate" ? "warn" : "danger";
  return {
    background: `var(--badge-${tone}-bg)`,
    color: `var(--badge-${tone}-fg)`,
    border: `1px solid var(--badge-${tone}-border)`,
  };
}
