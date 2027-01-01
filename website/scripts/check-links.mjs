#!/usr/bin/env node
/**
 * Checks every resource link and prints a Markdown report.
 *
 *   dead      404/410, a removed YouTube video, or a domain that no longer exists
 *   moved     a deep link that now lands on the site's home page
 *   unchecked the site refused or failed to answer (bot blocking, timeouts, 5xx);
 *             usually fine in a browser, so never reported as dead
 *
 * Usage: npm run check:links [-- --out report.md]
 * Exits 1 if any link is dead or moved, 2 if the check itself failed.
 * Needs Node 22.18+ (imports resources.ts directly); no npm install required.
 */
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const TIMEOUT_MS = 20_000;
const MAX_LANES = 16;
const LANES_PER_HOST = 3;
const SAME_HOST_DELAY_MS = 250;
const RETRY_DELAYS_MS = [2_000, 6_000];
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; link-checker)",
  Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** YouTube serves a normal page for removed videos; its oEmbed API returns an error. */
export function requestUrl(url) {
  const u = new URL(url);
  const host = u.hostname.replace(/^(www|m)\./, "");
  const isVideo = (host === "youtube.com" && u.pathname === "/watch") || (host === "youtu.be" && u.pathname.length > 1);
  const isPlaylist = host === "youtube.com" && u.pathname === "/playlist";
  return isVideo || isPlaylist ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url;
}

/** A site's front page: "/", a language root like "/en/", or a GitHub Pages project root. */
function isHome(u) {
  if (u.search) return false;
  if (u.hostname.endsWith(".github.io") && u.pathname.split("/").filter(Boolean).length <= 1) return true;
  return /^\/?([a-z]{2}([-_][a-z]{2})?\/?)?$/i.test(u.pathname);
}

/**
 * Classifies one response, or the Node error code if there was none.
 * @param {string} url
 * @param {{ status?: number, finalUrl?: string, error?: string }} response
 */
export function classify(url, { status = 0, finalUrl, error }) {
  if (error) return error === "ENOTFOUND" ? { kind: "dead", why: "domain not found" } : { kind: "unchecked", why: error };
  if (status === 404 || status === 410) return { kind: "dead", why: `HTTP ${status}` };
  if (status < 200 || status >= 300) return { kind: "unchecked", why: `HTTP ${status}` };
  if (finalUrl && !isHome(new URL(url)) && isHome(new URL(finalUrl))) return { kind: "moved", why: `redirects to ${finalUrl}` };
  return { kind: "ok" };
}

/** One entry per distinct URL, with every section that lists it. */
export function collectLinks(sections) {
  const links = new Map();
  for (const s of sections) {
    for (const r of [...(s.resources ?? []), ...(s.subsections ?? []).flatMap((sub) => sub.resources)]) {
      const link = links.get(r.url) ?? { url: r.url, title: r.title, sections: [] };
      if (!link.sections.includes(s.title)) link.sections.push(s.title);
      links.set(r.url, link);
    }
  }
  return [...links.values()];
}

async function request(url) {
  const target = requestUrl(url);
  try {
    const res = await fetch(target, { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
    await res.body?.cancel().catch(() => {});
    return { status: res.status, finalUrl: target === url ? res.url : undefined };
  } catch (err) {
    return { error: err.cause?.code ?? err.name };
  }
}

async function check(link) {
  let result = classify(link.url, await request(link.url));
  // Retry anything but a clean pass, so a blip isn't reported as dead. A refusal
  // (401/403) won't change, so there's no point asking again.
  for (const delay of RETRY_DELAYS_MS) {
    if (result.kind === "ok" || /^HTTP 40[13]$/.test(result.why)) break;
    await sleep(delay);
    result = classify(link.url, await request(link.url));
  }
  return { ...link, ...result };
}

/** Hosts in parallel, with at most LANES_PER_HOST requests at a time to each. */
async function checkAll(links) {
  const seen = new Map();
  const lanes = Map.groupBy(links, (l) => {
    const host = new URL(requestUrl(l.url)).hostname;
    const n = seen.get(host) ?? 0;
    seen.set(host, n + 1);
    return `${host} ${n % LANES_PER_HOST}`;
  });
  const queue = [...lanes.values()].sort((a, b) => b.length - a.length);
  const results = [];
  await Promise.all(
    Array.from({ length: MAX_LANES }, async () => {
      for (let lane = queue.shift(); lane; lane = queue.shift()) {
        for (const link of lane) {
          results.push(await check(link));
          await sleep(SAME_HOST_DELAY_MS);
        }
      }
    })
  );
  return results.sort((a, b) => a.url.localeCompare(b.url));
}

export function renderReport(results) {
  const of = (kind) => results.filter((r) => r.kind === kind);
  const list = (rows) => rows.map((r) => `- [${r.title}](${r.url}) (${r.sections.join(", ")}): ${r.why}`);
  const [dead, moved, unchecked] = [of("dead"), of("moved"), of("unchecked")];
  const out = [
    `Checked ${results.length} links: ${dead.length} dead, ${moved.length} redirected to a home page, ${unchecked.length} could not be checked.`,
  ];
  if (dead.length) out.push("", "## Dead", "", ...list(dead));
  if (moved.length) out.push("", "## Redirected to a home page", "", "The original page is probably gone.", "", ...list(moved));
  if (unchecked.length)
    out.push("", "<details>", `<summary>Could not be checked (${unchecked.length}), usually bot blocking</summary>`, "", ...list(unchecked), "", "</details>");
  return out.join("\n") + "\n";
}

async function main() {
  const { sections } = await import("../src/data/resources.ts");
  const results = await checkAll(collectLinks(sections));
  const report = renderReport(results);
  console.log(report);
  const out = process.argv.indexOf("--out");
  if (out !== -1) writeFileSync(process.argv[out + 1], report);
  // Nothing reachable means this machine is offline, not that every link died.
  if (!results.some((r) => r.kind === "ok")) throw new Error("No link could be reached; check the network.");
  process.exitCode = results.some((r) => r.kind === "dead" || r.kind === "moved") ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message ?? err);
    process.exit(2);
  });
}
