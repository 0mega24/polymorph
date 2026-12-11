import { test } from "@playwright/test";

import { expectAccessible, expectNoOverflow, loadStories, openStory } from "./checks.ts";
import { presets } from "./presets.ts";

// Every story under 12 presets × light/dark: no colour-contrast failures, no overflow.
// Runs only in the "presets" project (1440p, Chromium); see playwright.config.ts. One test per story and theme
// (12 page loads) stays well inside the 30 s timeout on a loaded runner, and the shards split it more evenly.
for (const story of loadStories()) {
  for (const theme of ["light", "dark"]) {
    test(`${story.id} ${theme} across presets`, async ({ page }) => {
      for (const [name, code] of Object.entries(presets)) {
        await test.step(name, async () => {
          await openStory(page, story.id, `preset:${code};theme:${theme}`);
          await expectNoOverflow(page, `${name} ${theme}`);
          await expectAccessible(page, ["color-contrast"]);
        });
      }
    });
  }
}
