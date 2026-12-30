// Visual regression: one story per component (its Default story, else its first), light and dark, at 1440 × 900
// in Chromium. Baselines live in visual.spec.ts-snapshots/. After an intended change: make e2e ARGS=--update-snapshots
// and review the new images in the diff. Demo pages are skipped: they change with every component.
import { expect, test } from "@playwright/test";

import { loadStories, onePerComponent, openStory } from "./checks.ts";

const PROJECT = "1440p · chromium";
const VIEWPORT = { width: 1440, height: 900 };

for (const id of onePerComponent(loadStories())) {
  for (const theme of ["light", "dark"]) {
    test(`${id} looks the same (${theme})`, async ({ page }) => {
      test.skip(test.info().project.name !== PROJECT, `runs once, in ${PROJECT}`);
      await page.setViewportSize(VIEWPORT);
      await openStory(page, id, `theme:${theme}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await expect(page).toHaveScreenshot(`${id}-${theme}.png`, { animations: "disabled", caret: "hide" });
    });
  }
}
