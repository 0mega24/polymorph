import { expect, test } from "@playwright/test";

import {
  expectAccessible,
  expectHitTargets,
  expectNoIosZoom,
  expectNoOverflow,
  expectNoPhoneIsland,
  isTouch,
  loadStories,
  viewportWidth,
} from "./checks.ts";
import { lookTest, showStory } from "./open-story.ts";

// Every Storybook story runs in every device profile (see devices.ts); axe in one profile per engine.
const stories = loadStories();

test("emulated pointer type matches the profile", async ({ page }, info) => {
  await page.goto("/iframe.html");
  const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
  expect(coarse).toBe(isTouch(info));
});

test("root text size grows only on very wide screens (16px up to 1920px, 20px at 3840px)", async ({ page }, info) => {
  await page.goto("/iframe.html");
  const expected = Math.min(20, Math.max(16, 12 + (0.2083 * viewportWidth(info)) / 100));
  const size = await page.evaluate(() => Number.parseFloat(getComputedStyle(document.documentElement).fontSize));
  expect(size).toBeCloseTo(expected, 1);
});

for (const story of stories) {
  lookTest(story.id, async ({ page, browserName }, info) => {
    await showStory(page, story.id);
    await expectNoOverflow(page);
    await expectHitTargets(page, isTouch(info));
    if (browserName === "webkit" && isTouch(info)) {
      await expectNoIosZoom(page);
    }
    await expectNoPhoneIsland(page, story, viewportWidth(info));
    // Axe runs in one profile per engine (`axe` in devices.ts); overflow and hit targets change with the viewport.
    if (info.project.metadata["axe"] === true) {
      await expectAccessible(page);
    }
  });
}
