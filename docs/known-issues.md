# Known issues

Gotchas that are not obvious from the code.

- **Playwright pin.** `@playwright/test` in `e2e/package.json` is pinned to the `playwright-driver` version of the
  nixpkgs in `flake.lock`, because the dev shell takes its browsers from nixpkgs (CI installs them with `playwright install`). Do not merge a Playwright bump
  until nixpkgs has the same `playwright-driver` version; then bump both together.
- **E2E run time.** One device project is about 620 tests. Run one while you work
  (`make e2e-run ARGS="--project='1080p · chromium'"`). A PR runs a phone, an iPhone and a desktop in parallel; the other
  devices, the presets and the width sweep run weekly (`.github/workflows/storybook.yml`).
- **Presets spec under load.** Each `presets` test loads one story 12 times (12 presets, one theme) and takes about
  7-15 s of its 30 s timeout. On a loaded host it can time out with no fault; rerun the failed tests alone before
  you debug.
- **Browsers outside the dev shell.** On NixOS, browsers from `playwright install` do not start (missing system
  libraries). Use `nix develop`, which sets `PLAYWRIGHT_BROWSERS_PATH`.
- **Pictures are compared in CI only.** `e2e/pictures/` comes from the browsers and fonts of GitHub's Ubuntu runner
  (`make pictures`). The older set never showed a bold heading, so do not record it on another machine.
- **WebKit and EGL.** The nix WebKit needs an EGL vendor; on a host without system GL (headless servers, containers) it
  exits with "Could not create EGL display". The dev shell points `__EGL_VENDOR_LIBRARY_FILENAMES` at nix Mesa.
- **Storybook reloads the page when a switch comes too early.** If the last story is still rendering, Storybook calls
  `location.reload()`, and a browser test fails with "Execution context was destroyed". `showStory` in
  `e2e/open-story.ts` therefore waits for `storyFinished` after each step, not for `storyRendered`.
- **Unit test files share their modules** (`isolate: false`, random file order). A file with `vi.mock` calls
  `vi.resetModules()` before and after, and imports the part inside the test (`time-series-renders.test.tsx`).
