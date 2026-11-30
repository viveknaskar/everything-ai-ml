import type { PathLevel } from "@/data/paths";

// Same colours as the Beginner/Intermediate/Advanced badges in ResourceSection.
export function levelStyle(level: PathLevel) {
  if (level === "Beginner")
    return { background: "rgba(34,197,94,0.15)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)" };
  if (level === "Intermediate")
    return { background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" };
  return { background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" };
}
