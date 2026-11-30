// Derives a short "where does this link go" label from a resource URL,
// e.g. "youtube.com · Video" or "github.com · Repo". Only kinds that can be
// told reliably from the URL get a label; everything else shows the site alone.

export type SourceKind = "Video" | "Playlist" | "Repo" | "Paper" | "Course" | "Docs" | "Book" | "Community";

export interface Source {
  site: string;
  kind?: SourceKind;
}

const COURSE_SITES = [
  "coursera.org",
  "deeplearning.ai",
  "cloudskillsboost.google",
  "edx.org",
  "academy.claude.com",
  "course.fast.ai",
  "ocw.mit.edu",
  "khanacademy.org",
  "fullstackdeeplearning.com",
];

export function getSource(url: string): Source {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { site: url };
  }
  const site = u.hostname.replace(/^www\./, "");
  const path = u.pathname;

  const kind = ((): SourceKind | undefined => {
    if (site === "youtube.com" || site === "youtu.be")
      return path.startsWith("/playlist") || u.searchParams.has("list") ? "Playlist" : "Video";
    if (site === "github.com") return path.split("/").filter(Boolean).length >= 2 ? "Repo" : undefined;
    if (site === "arxiv.org") return "Paper";
    if (COURSE_SITES.some((s) => site === s || site.endsWith(`.${s}`))) return "Course";
    if (site === "huggingface.co" && path.startsWith("/learn")) return "Course";
    if (site === "learn.microsoft.com" && path.includes("/training")) return "Course";
    if (site === "discord.com" || site === "discord.gg") return "Community";
    if (site === "amazon.com" || site === "oreilly.com") return "Book";
    if (site.startsWith("docs.") || path.startsWith("/docs")) return "Docs";
    return undefined;
  })();

  return { site, kind };
}

export function formatSource(url: string): string {
  const { site, kind } = getSource(url);
  return kind ? `${site} · ${kind}` : site;
}
