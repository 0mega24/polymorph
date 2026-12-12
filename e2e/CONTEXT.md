# e2e - browser tests

One job: run every Storybook story in real browsers: overflow, tap targets and iOS zoom on each device profile, axe
in one profile per engine (`axe` in `devices.ts`); contrast under 12 presets × light/dark (the `presets` project);
layout geometry (centring, gaps, containment) at 320, 768, 1440 and 3840 px in Chromium; visual baselines; and a
320–3840 px width sweep.

## Inputs

- Working (this change): `stories.spec.ts`, `presets.spec.ts`, `layout.spec.ts`, `visual.spec.ts`, `sweep.spec.ts`,
  `screenshots.spec.ts`, `terminal.spec.ts` (the terminal demo keyboard, its own project), `checks.ts`.
- Reference (every change): `devices.ts` (profiles, single source), `presets.ts`, `playwright.config.ts`,
  `../docs/known-issues.md` (Playwright pin, run time).

Do NOT load: `test-results/`, `playwright-report/`, `../apps/docs/storybook-static/` beyond `index.json`.

## Process

1. Browsers come from the nix dev shell; `@playwright/test` stays pinned to nixpkgs' version.
2. Build Storybook first: `make storybook` (`make e2e` and `make sweep` do). Then `make e2e-run` with Playwright
   arguments, for one profile `ARGS="--project='1080p · chromium'"`, for the presets `ARGS=--project=presets`,
   layout geometry only `ARGS="--project='layout · chromium'"`. Sweep: `make sweep`.
3. CI builds Storybook once; four jobs share it, each with `--shard=i/4`. Tests run fully parallel, so a shard
   splits by test, not by file. Playwright cuts shards by test count in project order, so `PWTEST_SHARD_WEIGHTS` in
   `e2e.yml` gives each shard the number of tests that takes a quarter of the recorded time. After a big change to
   the tests, recompute it from JSON reports: `make ci-times ARGS="weights 4 <report.json>..."`.
4. A failure is a component bug until proved otherwise; do not loosen a check or a timeout to pass.
5. Visual baselines (`visual.spec.ts`, one story per component, light and dark, 1440 × 900; only in the
   `1440p · chromium` project): after an intended change, `make e2e-run ARGS="visual.spec.ts
   --project='1440p · chromium' --update-snapshots"`, then look at every changed image in the diff before you
   commit it.
6. README images: `make screenshots` writes the PNG files in `../docs/images/` (`screenshots.spec.ts`,
   Chromium, scale 2). It first deletes the old files there. Each image is a frame: one element of the story page
   (`frame` selector; the story's decorator root by default) with `PAD` on each side and its own background, so the
   padding is the same everywhere. An overlay (dialog) is its box grown by `PAD`, on the backdrop. Two panels make
   a pair: both frames get the larger size (the extra space has the panel's own background), the content stays at
   the top left, and `GAP` of transparent space separates them. The images are PNG because Chromium's lossless
   WebP was larger. A second run must give the same bytes. Look at each changed image before you commit it.

## Outputs

- Pass/fail; `test-results/` and `playwright-report/` (git-ignored).

## Check

`make e2e`.
