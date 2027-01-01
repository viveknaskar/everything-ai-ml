#!/usr/bin/env node
/**
 * Waits for every GitHub Actions run on one commit, then prints one line per
 * run. Exits 0 if all passed, 1 if any failed, 2 on timeout or no runs.
 *
 * Usage: npm run wait:ci [-- <sha>]   (default: HEAD)
 * Needs the GitHub CLI (`gh`), signed in.
 */
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const POLL_MS = 10_000;
const TIMEOUT_MS = 8 * 60_000;
// Runs take a few seconds to appear after a push.
const APPEAR_MS = 45_000;
const PASSED = new Set(["success", "skipped", "neutral"]);

/** Returns "wait", "pass", "fail", "none" or "timeout" for the runs seen so far. */
export function decide(runs, elapsedMs) {
  if (runs.length === 0) return elapsedMs < APPEAR_MS ? "wait" : "none";
  if (runs.some((r) => r.status === "completed" && !PASSED.has(r.conclusion))) return "fail";
  if (runs.every((r) => r.status === "completed")) return "pass";
  return elapsedMs < TIMEOUT_MS ? "wait" : "timeout";
}

async function main() {
  const sha = execFileSync("git", ["rev-parse", process.argv[2] ?? "HEAD"], { encoding: "utf8" }).trim();
  const start = Date.now();
  for (;;) {
    let runs = null;
    try {
      const out = execFileSync(
        "gh",
        ["run", "list", "--commit", sha, "--json", "name,status,conclusion,url"],
        { encoding: "utf8", timeout: 30_000 }
      );
      runs = JSON.parse(out);
    } catch (err) {
      // Ride out a network blip, but not past the overall limit.
      if (Date.now() - start >= TIMEOUT_MS) throw err;
    }
    const result = runs ? decide(runs, Date.now() - start) : "wait";
    if (result !== "wait") {
      for (const r of runs) {
        const state = r.conclusion || r.status;
        console.log(`${r.name}: ${state}${PASSED.has(state) ? "" : ` ${r.url}`}`);
      }
      console.log(`${sha.slice(0, 7)}: ${result === "none" ? "no CI runs (is it pushed, or marked [skip ci]?)" : result}`);
      process.exit(result === "pass" ? 0 : result === "fail" ? 1 : 2);
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err.message ?? err);
    process.exit(2);
  });
}
