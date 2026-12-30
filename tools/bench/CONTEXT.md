# tools/bench - size, speed and memory against a floor

One job: measure the size, speed and memory of polymorph parts and of a hand-written minimal version (the "floor") of
each, with the same code, and write one report.

## Inputs

- Working (this change): `cases.tsx` (one record for each case: polymorph part, floor part, user action),
  `floor/` (floor parts, `floor.css`, one bundle entry for each case), `browser/main.tsx` (the page that is timed).
- Reference (every change): `../bundle/build.ts` (the bundler that `size.ts` reuses), `../bundle/entries/`,
  `../../apps/docs/stories/blocks/` (the Blocks page for SSR, hydrate and profiles).

Do NOT load: `results/`, `report/`, `dist*/` (product), `node_modules/`.

## Process

1. A new case needs: a record in `cases.tsx`, a floor part, a floor entry `floor/<name>.ts`, a `@case <name>` block in
   `floor/floor.css`, and a `tools/bundle/entries/<name>.ts` entry.
2. The floor keeps the accessibility of the polymorph part (name, role, state, keyboard) with the least HTML and JS.
3. Run `make bench` on a quiet machine. It pins four CPUs and runs at normal priority. `BENCH_QUICK=1` (5 warm-up runs,
   20 samples) is enough for the ratios of the gate, not for milliseconds.
4. Scripts, in order: `size.ts` (JS and CSS bytes), `ssr.bench.tsx` (Vitest, renderToString), `browser.ts` (mount,
   update, hydrate, memory in Chromium), `profile.ts` (CPU profiles), `report.ts`.

5. CI runs only `pnpm --filter bench gate`: `gate.ts` runs a quick `browser.ts` and compares each part with its floor. A part
   over its limit is measured again, and fails when it is over three times.

## Outputs

- `results/*.json` (every number has its unit in the key), `results/profiles/*.cpuprofile`,
  `report/report.md`. All git-ignored.

## Check

`make bench`.
