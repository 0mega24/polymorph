# e2e - browser tests

One job: run every Storybook story in real browsers: overflow, tap targets and iOS zoom on each device profile, axe
in one profile per engine (`axe` in `devices.ts`); contrast under 12 presets × light/dark (the `presets` project);
layout geometry (centring, gaps, containment) at 320, 768, 1440 and 3840 px in Chromium; component pictures; and a
320–3840 px width sweep.

## Inputs

- Working (this change): `stories.spec.ts`, `presets.spec.ts`, `layout.spec.ts`, `pictures.spec.ts`, `sweep.spec.ts`,
  `screenshots.spec.ts`, `atlas.spec.ts` and `terminal.spec.ts` (the demos, one project), `checks.ts`, `open-story.ts`.
- Reference (every change): `devices.ts` (profiles, single source), `presets.ts`, `playwright.config.ts`,
  `../docs/known-issues.md` (Playwright pin, run time).

Do NOT load: `test-results/`, `playwright-report/`, `../apps/docs/storybook-static/` beyond `index.json`.

## Process

1. Browsers come from the nix dev shell; `@playwright/test` stays pinned to nixpkgs' version.
2. Build Storybook first: `make storybook` (`make e2e` and `make sweep` do). Then `make e2e-run` with Playwright
   arguments, for one profile `ARGS="--project='1080p · chromium'"`, for the presets `ARGS=--project=presets`,
   layout geometry only `ARGS="--project='layout · chromium'"`. Sweep: `make sweep`.
3. In CI (`storybook.yml`) each job builds Storybook and runs one project, or a part of it with `--shard`. A PR runs
   Pixel 8, iPhone 15, 1440p, the pictures, layout and demos; the rest runs weekly. A new project needs
   a row in one of the two lists there.
4. A test that only looks at a story uses `lookTest` and `showStory` (`open-story.ts`): the page stays open and switches
   story, which is about 5 times faster than a load. A test that clicks or types uses `test` and `openStory`.
5. A failure is a component bug until proved otherwise; do not loosen a check or a timeout to pass.
6. Pictures (`pictures.spec.ts` against `pictures/`; one story per component in light and dark, its variant and size stories in light, 1440 × 900) are compared
   in CI only, because fonts and browser builds draw text differently. After an intended change: push, wait for the
   Pictures job to fail, run `make pictures`, look at every changed image in the diff, then commit. Delete the
   pictures of a story you removed.
7. README images: `make screenshots` writes the PNG files in `../docs/images/` (`screenshots.spec.ts`,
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
