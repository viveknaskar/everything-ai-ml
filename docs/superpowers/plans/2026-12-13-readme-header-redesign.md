# README Header Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the root README an ECC-style first screen (hero, badge rows, three cards, generated counts table) and a live star-history chart.

**Architecture:** A new pure module `website/scripts/readme-stats.mjs` computes and renders the counts table; `generate-readme.mjs` splices it into a second marked region (`AUTOGEN-STATS`) in the README header, and `check:readme` covers both regions. The hero, badges, cards and chart are static hand-written HTML/Markdown outside the markers.

**Tech Stack:** Node ESM scripts, vitest, GitHub-flavored Markdown/HTML, shields.io, star-history.com.

**Spec:** `docs/superpowers/specs/2026-12-13-readme-header-redesign-design.md`

## Global Constraints

- No partner-logo strip. No logos or wording that imply partnerships.
- Resource list layout (the existing `AUTOGEN:START`/`AUTOGEN:END` region) is unchanged.
- Keep the existing visitor badge and Sponsor badge.
- Commit messages in past tense, no `Co-Authored-By` lines. Do not push until the user says "commit and push".
- 33 top-level sections is too long for a per-section table: per the spec's fallback, the counts table shows totals only.

## Review Focus

- A section that has only `subsections` (no `resources`) must still be counted: covered by a `computeStats` test.
- Running `gen:readme` twice must be a no-op and `check:readme` must pass right after: covered in Task 1 Step 6.
- README missing the `AUTOGEN-STATS` markers must fail with a message naming the markers, not silently skip: covered by a `spliceRegion` test.
- `check:readme` must fail if someone hand-edits a number in the stats table: covered in Task 1 Step 6.
- Relative image paths (`website/public/og-image.png`) must resolve on github.com: checked visually in Task 2 Step 3.

---

### Task 1: Generated counts table

**Files:**
- Create: `website/scripts/readme-stats.mjs`
- Modify: `website/scripts/generate-readme.mjs` (`splice` → generic `spliceRegion`; `main` applies both regions)
- Modify: `README.md` (insert empty `AUTOGEN-STATS` markers after the intro paragraph)
- Test: `website/tests/readme-stats.test.ts`

**Interfaces:**
- Produces, from `readme-stats.mjs`:
  - `STATS_START = "<!-- AUTOGEN-STATS:START — generated from website/src/data/resources.ts via \`npm run gen:readme\` -->"`
  - `STATS_END = "<!-- AUTOGEN-STATS:END -->"`
  - `computeStats(sections: Section[]): { sections: number; subsections: number; resources: number; newResources: number; githubRepos: number }` — `newResources` counts `badge === "NEW"`; `githubRepos` counts URLs whose host is `github.com` and whose path has at least two segments.
  - `renderStats(stats): string` — returns `STATS_START`, blank line, a centered Markdown table with header `| Included | Count |` and rows in this order: `Sections`, `Subsections`, `Resources`, `New (marked NEW)`, `GitHub repos`, blank line, `STATS_END`.
  - `spliceRegion(readme: string, start: string, end: string, generated: string): string` — throws `Error` whose message contains both marker strings if either is missing.
- `generate-readme.mjs` imports these; its existing `splice` becomes `spliceRegion(readme, START, END, renderBody(sections))`.

- [ ] **Step 1: Write the failing tests** in `website/tests/readme-stats.test.ts`:
  - `computeStats` on a fixture of two sections (one with only subsections holding 2 resources, one with 3 resources, one marked `badge: "NEW"`, one `https://github.com/a/b`, one `https://github.com/a`) returns `{ sections: 2, subsections: 1, resources: 5, newResources: 1, githubRepos: 1 }`.
  - `renderStats(...)` output starts with `STATS_START`, ends with `STATS_END`, and contains `| Resources | 5 |`.
  - `spliceRegion("a<S>x<E>b", "<S>", "<E>", "<S>y<E>")` returns `"a<S>y<E>b"`.
  - `spliceRegion("no markers", "<S>", "<E>", "z")` throws with a message containing `<S>` and `<E>`.
  - `computeStats` on the real `sections` from `@/data/resources` returns `sections === 33` and `resources > 0`.
- [ ] **Step 2: Run** `cd website && npx vitest run tests/readme-stats.test.ts` — Expected: FAIL (module not found).
- [ ] **Step 3: Implement** `readme-stats.mjs` per the Interfaces block (plain ESM, no dependencies; the test imports it via a relative path `../scripts/readme-stats.mjs`).
- [ ] **Step 4: Run** the same test — Expected: PASS. Then `npm test` — Expected: all pass.
- [ ] **Step 5: Wire it in.** Add the two markers to `README.md` directly after the intro sentence ("A curated collection…"). In `generate-readme.mjs`, compute `next` by applying `spliceRegion` for the list region and then for the stats region.
- [ ] **Step 6: Verify.** `npm run gen:readme` → "regenerated"; run it again → "already up to date"; `npm run check:readme` → "in sync". Change one number in the README stats table by hand, run `check:readme` → exits 1; then `npm run gen:readme` to restore.

### Task 2: Static header, cards and star-history chart

**Files:**
- Modify: `README.md` (header above the stats markers; footer above `## Contributing`)

**Interfaces:**
- Consumes: the `AUTOGEN-STATS` region from Task 1 (stays where Task 1 put it; do not edit inside it).

- [ ] **Step 1: Rewrite the header** (everything above the stats markers), in this order:
  1. `<p align="center"><img src="website/public/og-image.png" alt="Everything AI/ML: curated resources for Generative AI, ML, Agentic AI, RAG, Fine-tuning and MLOps" width="100%"></p>`
  2. `# Everything AI/ML` kept as `<h1 align="center">` so it stays the page title.
  3. Centered badge row 1 (star-history): trending and rank badges for `viveknaskar/everything-ai-ml`, light/dark `<picture>` like ECC's, linking to `https://www.star-history.com/viveknaskar/everything-ai-ml`.
  4. Centered badge row 2 (shields): GitHub stars, forks, contributors (all `img.shields.io/github/...` for `viveknaskar/everything-ai-ml`), the existing visitor badge, License, Sponsor, Live Site.
  5. The existing intro sentence, centered.
  6. A centered three-column table (ECC layout, `width="33%"` cells): **Live Site** → `https://everythingaiml.thedeveloperstory.com/` ("Browse the interactive cheatsheet"); **Sponsor** → `https://github.com/sponsors/viveknaskar` ("Fund the project"); **Newsletter** → `https://savvymonk.substack.com/` ("SavvyMonk: stay updated with the latest in AI"). Use an emoji as each card's icon.
  7. The `AUTOGEN-STATS` region (unchanged), then `----` as today.
  Remove the two old `>` callout lines; their links now live in the cards.
- [ ] **Step 2: Add the chart** as a `## Star History` section directly above `## Contributing`: a `<picture>` with dark/light sources from `https://api.star-history.com/svg?repos=viveknaskar/everything-ai-ml&type=Date` (`&theme=dark` for dark), linked to the star-history page.
- [ ] **Step 3: Verify.** `cd website && npm run check:readme && npm test` → in sync, all pass. Render check: `gh api markdown -f mode=gfm -f context=viveknaskar/everything-ai-ml -f text="$(cat ../README.md)" > /private/tmp/claude-501/s/526110148059/scratchpad/readme.html` and open it; confirm the hero image, badges, cards and stats table render and are centered (local image paths only resolve once pushed; confirm the hero on github.com after the push).
- [ ] **Step 4: Commit** both tasks together once verified:

```bash
git add README.md website/scripts/readme-stats.mjs website/scripts/generate-readme.mjs website/tests/readme-stats.test.ts docs/superpowers
git commit -m "Redesigned README header with hero, badges, cards, generated stats and star history"
```
  Do not push until the user says "commit and push".
