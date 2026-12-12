# README header redesign (ECC-style)

## Intent
Make the README's first screen look as polished as affaan-m/ECC's, so visitors take the list seriously and are nudged to star, sponsor or subscribe.

## Goals
- Full-width hero banner: `website/public/og-image.png`, centered.
- Centered badge rows: stars, forks, contributors, license, live site, plus star-history trending and rank badges.
- Three-card row: Live Site · Sponsor · Newsletter (SavvyMonk), in ECC's table layout.
- "What's included" table with counts, generated from `resources.ts`.
- Live star-history chart near the bottom, above Contributing.

## Non-goals / anti-goals
- No partner-logo strip until there are real sponsors (decided: skip).
- No change to how the resource list itself is laid out.
- No translations.
- No logos or claims that imply partnerships that don't exist.

## Constraints
- The resource list between `AUTOGEN:START`/`AUTOGEN:END` is generated; CI's `check:readme` fails on hand edits there.
- The counts table must not drift, so it is generated too.

## Approaches
- **Counts table hand-written in the header:** simplest, but goes stale with every new resource. Rejected.
- **Counts table generated into its own marked region (chosen):** `generate-readme.mjs` rewrites a second region (`AUTOGEN-STATS:START`/`END`) in the header; `check:readme` covers both regions.
- **Counts inside the existing AUTOGEN region:** would place the table below the header's cards, not beside the badges where ECC has it. Rejected.

## Decided
- Hero and cards use existing assets and links; badges use shields.io and star-history.com.
- Counts: sections, subsections, total resources, resources marked NEW, plus one row per top-level section with its resource count (builder's call on exact rows if that table gets too long: fall back to totals only).
- Existing visitor badge and Sponsor badge stay.

## Left to the builder
- Exact badge order and styling; card icons (emoji or shields).
- Unit tests for the new stats generation alongside the existing vitest suite.
