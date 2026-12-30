import { expectNoOverflow, loadStories } from "./checks.ts";
import { lookTest, showStory } from "./open-story.ts";

// Every story at every 40px from 320 to 3840 wide: catches layouts that break between the named devices.
// Slow, so it only runs with SWEEP=1 (nightly in CI).
const WIDTHS = Array.from({ length: (3840 - 320) / 40 + 1 }, (_, i) => 320 + i * 40);

for (const story of loadStories()) {
  lookTest(`${story.id} width sweep`, async ({ page }) => {
    await showStory(page, story.id);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await expectNoOverflow(page, `at ${width}px`);
    }
  });
}
