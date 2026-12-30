// The terminal demo's keyboard: Ctrl-b then a digit picks a pane, j and k move between its rows.
import { expect, test } from "@playwright/test";

import { openStory } from "./open-story.ts";

test("terminal demo: Ctrl-b 2 activates and focuses pane 2, j moves to the next row", async ({ page }) => {
  await openStory(page, "demo-terminal--page");
  await page.keyboard.press("Control+b");
  await page.keyboard.press("2");
  await expect(page.locator("#pane-2")).toHaveAttribute("data-active", "true");
  await expect(page.locator("#pane-2 [data-roving-item]").nth(0)).toBeFocused();
  await page.keyboard.press("j");
  await expect(page.locator("#pane-2 [data-roving-item]").nth(1)).toBeFocused();
});

test("terminal demo: a modifier key after Ctrl-b keeps the prefix", async ({ page }) => {
  await openStory(page, "demo-terminal--page");
  await page.keyboard.press("Control+b");
  // Shift alone, as on keyboards that need it for digits.
  await page.keyboard.press("Shift");
  await page.keyboard.press("3");
  await expect(page.locator("#pane-3")).toHaveAttribute("data-active", "true");
});
