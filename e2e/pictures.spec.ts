// Pictures: one story per component (its Default story, else its first) in light and dark, and the stories that show a
// component's variants and sizes in light, at 1440 × 900 in Chromium, against e2e/pictures/. Fonts and browser builds draw text differently, so only CI compares. After an intended
// change: `make pictures` takes the new ones from the CI run of this branch; look at each one in the diff.
// Demo pages are skipped: they change with every component.
import { expect } from "@playwright/test";

import { loadStories, onePerComponent } from "./checks.ts";
import { lookTest, showStory } from "./open-story.ts";

/** Stories that show what a prop looks like. They stand in for unit tests on class strings. */
const VARIANT =
  /--(?:.*(?:variants|sizes|tones|states|columns)|ratios|gaps|minimums|thresholds|justify|align|destructive|secondary|outline|muted|compact|chips|segmented|always-show|alt|band|removable|size-.*|full-screen|backdrop-.*)$/u;

const stories = loadStories();
const main = onePerComponent(stories);
const variants = stories.map(({ id }) => id).filter((id) => VARIANT.test(id) && !main.includes(id));
const shots = [
  ...main.flatMap(
    (id) =>
      [
        { id, theme: "light" },
        { id, theme: "dark" },
      ] as const,
  ),
  ...variants.map((id) => ({ id, theme: "light" })),
];

for (const { id, theme } of shots) {
  lookTest(`${id} looks the same (${theme})`, async ({ page }) => {
    await showStory(page, id, `theme:${theme}`);
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect(page).toHaveScreenshot(`${id}-${theme}.png`, { animations: "disabled", caret: "hide" });
  });
}
