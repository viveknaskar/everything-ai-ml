# Working in this repo with a coding agent

- Resources live in `website/src/data/resources.ts`. After editing it, run `npm run gen:readme` in `website/` and commit `README.md` with it.
- Before pushing, run `npm test` and `npm run check:readme` in `website/`; they are independent, so run them at the same time.
- Adding several resources? Put them in one push. Every push to `main` tests, builds and deploys two sites.
- After pushing, run `npm run wait:ci` in `website/` as a background task and carry on. Don't write `sleep` or polling loops around `gh run list`.
- When looking for an existing entry, `grep` for its URL and trim the output (`cut -c1-200`); don't read all of `resources.ts`.
