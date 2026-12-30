// Pictures: one story per component (its Default story, else its first), light and dark, at 1440 × 900 in Chromium,
// against e2e/pictures/. Fonts and browser builds draw text differently, so only CI compares. After an intended
// change: `make pictures` takes the new ones from the CI run of this branch; look at each one in the diff.
// Demo pages are skipped: they change with every component.
import { expect, test } from "@playwright/test";

import { loadStories, onePerComponent, openStory } from "./checks.ts";

for (const id of onePerComponent(loadStories())) {
  for (const theme of ["light", "dark"]) {
    test(`${id} looks the same (${theme})`, async ({ page }) => {
      await openStory(page, id, `theme:${theme}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await expect(page).toHaveScreenshot(`${id}-${theme}.png`, { animations: "disabled", caret: "hide" });
    });
  }
}
