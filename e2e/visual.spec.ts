// Visual regression: one story per component (its Default story, else its first), light and dark, at 1440 × 900
// in Chromium. Baselines live in visual.spec.ts-snapshots/. After an intended change: make e2e ARGS=--update-snapshots
// and review the new images in the diff. Demo pages are skipped: they change with every component.
import { expect, test } from "@playwright/test";

import { loadStories, openStory } from "./checks.ts";
import type { Story } from "./checks.ts";

const PROJECT = "1440p · chromium";
const VIEWPORT = { width: 1440, height: 900 };

/** The Default story of each component, else its first story. */
function onePerComponent(stories: readonly Story[]): string[] {
  const byComponent = new Map<string, string[]>();
  for (const { id } of stories) {
    const component = id.split("--")[0] ?? id;
    byComponent.set(component, [...(byComponent.get(component) ?? []), id]);
  }
  return [...byComponent]
    .filter(([component]) => !component.startsWith("demo-"))
    .map(([component, ids]) => ids.find((id) => id === `${component}--default`) ?? ids[0] ?? component);
}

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
