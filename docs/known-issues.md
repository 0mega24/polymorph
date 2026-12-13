# Known issues

Gotchas that are not obvious from the code.

- **Playwright pin.** `@playwright/test` in `e2e/package.json` is pinned to the `playwright-driver` version of the
  nixpkgs in `flake.lock`, because the dev shell takes its browsers from nixpkgs. Do not merge a Playwright bump
  until nixpkgs has the same `playwright-driver` version; then bump both together.
- **E2E run time.** The full run is 4,922 tests: 12 device projects × 340, the 128 visual tests (in
  `1440p · chromium`), 36 in `layout · chromium` and 678 in `presets` (one per story and theme, plus the toolbar and Button control checks). One device project takes about 2 minutes on 3 workers. Run one project while you work
  (`make e2e-run ARGS="--project='1080p · chromium'"`). CI splits the run into four jobs (`.github/workflows/e2e.yml`).
- **Presets spec under load.** Each `presets` test loads one story 12 times (12 presets, one theme) and takes about
  7-15 s of its 30 s timeout. On a loaded host it can time out with no fault; rerun the failed tests alone before
  you debug.
- **Browsers outside the dev shell.** On NixOS, browsers from `playwright install` do not start (missing system
  libraries). Use `nix develop`, which sets `PLAYWRIGHT_BROWSERS_PATH`.
- **Visual baselines and the browser build.** `e2e/visual.spec.ts-snapshots/` was recorded with the dev shell's
  Chromium and fonts (nixpkgs). Another Chromium build or font set (for example `playwright install` on a CI runner)
  can move text by a pixel and fail every image. Record and compare baselines in the dev shell only.
- **WebKit and EGL.** The nix WebKit needs an EGL vendor; on a host without system GL (headless servers, containers) it
  exits with "Could not create EGL display". The dev shell points `__EGL_VENDOR_LIBRARY_FILENAMES` at nix Mesa.
