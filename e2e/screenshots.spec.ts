// README images: written to docs/images/ by `make screenshots`, only with SCREENSHOTS=1. The images are committed;
// scale 2 (sharp text when GitHub shows them at the column width) and disabled animations keep the bytes the same
// from run to run. Each shot crops to what tells its story, so the text stays readable in the README.
import fs from "node:fs";
import path from "node:path";

import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { loadStories, openStory } from "./checks.ts";

const VIEWPORTS = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const IMAGES = path.join(import.meta.dirname, "../docs/images");

type Shot = {
  name: string; // file name in docs/images, without extension
  id: string; // story id
  viewport: keyof typeof VIEWPORTS;
  theme: "light" | "dark" | "split"; // split: left half light, right half dark, one image
  clip: { x: number; y: number; width: number; height: number }; // CSS px of the viewport
};

const SHOTS: Shot[] = [
  {
    name: "atlas-dashboard-desktop",
    id: "demo-atlas--dashboard",
    viewport: "desktop",
    theme: "split",
    clip: { x: 256, y: 0, width: 1024, height: 740 },
  },
  {
    name: "atlas-dashboard-phone",
    id: "demo-atlas--dashboard",
    viewport: "phone",
    theme: "light",
    clip: { x: 0, y: 0, width: 390, height: 550 },
  },
  {
    name: "atlas-settings-desktop",
    id: "demo-atlas--settings",
    viewport: "desktop",
    theme: "light",
    clip: { x: 256, y: 56, width: 1024, height: 560 },
  },
  {
    name: "atlas-settings-phone",
    id: "demo-atlas--settings",
    viewport: "phone",
    theme: "light",
    clip: { x: 0, y: 56, width: 390, height: 556 },
  },
  {
    name: "atlas-landing-desktop",
    id: "demo-atlas--landing",
    viewport: "desktop",
    theme: "light",
    clip: { x: 256, y: 140, width: 1024, height: 390 },
  },
  {
    name: "atlas-landing-phone",
    id: "demo-atlas--landing",
    viewport: "phone",
    theme: "light",
    clip: { x: 0, y: 56, width: 390, height: 620 },
  },
  {
    name: "dialog-desktop",
    id: "overlays-dialog--auto",
    viewport: "desktop",
    theme: "dark",
    clip: { x: 368, y: 308, width: 544, height: 184 },
  },
  {
    name: "dialog-phone",
    id: "overlays-dialog--auto",
    viewport: "phone",
    theme: "dark",
    clip: { x: 0, y: 630, width: 390, height: 214 },
  },
  {
    name: "theming-presets",
    id: "theme-showcase--presets",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 900, height: 548 },
  },
  {
    name: "theming-light-dark",
    id: "theme-showcase--light-and-dark",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 900, height: 238 },
  },
  {
    name: "theming-nested",
    id: "theme-showcase--nested",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 400, height: 492 },
  },
  {
    name: "theming-defaults-before",
    id: "theme-showcase--buttons",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 410, height: 40 },
  },
  {
    name: "theming-defaults-after",
    id: "theme-showcase--buttons-with-defaults",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 410, height: 40 },
  },
  {
    name: "theming-variant",
    id: "theme-showcase--variant",
    viewport: "desktop",
    theme: "light",
    clip: { x: 16, y: 16, width: 260, height: 100 },
  },
];

/** Joins the left half of the light PNG and the right half of the dark PNG; Playwright has no image join. */
async function splitPng(page: Page, light: Buffer, dark: Buffer): Promise<Buffer> {
  const url = await page.evaluate(
    async (pngs) => {
      const bitmaps = await Promise.all(
        pngs.map(async (png) => {
          const response = await fetch(`data:image/png;base64,${png}`);
          return createImageBitmap(await response.blob());
        }),
      );
      const [left, right] = bitmaps;
      if (left === undefined || right === undefined) {
        throw new Error("two images expected");
      }
      // The canvas takes the bitmap size, so it follows deviceScaleFactor in playwright.config.ts.
      const canvas = document.createElement("canvas");
      canvas.width = left.width;
      canvas.height = left.height;
      const context = canvas.getContext("2d");
      if (context === null) {
        throw new Error("no 2d canvas");
      }
      const half = canvas.width / 2;
      context.drawImage(left, 0, 0, half, canvas.height, 0, 0, half, canvas.height);
      context.drawImage(right, half, 0, half, canvas.height, half, 0, half, canvas.height);
      return canvas.toDataURL("image/png");
    },
    [light.toString("base64"), dark.toString("base64")],
  );
  return Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
}

test("every listed story exists", () => {
  const known = new Set(loadStories().map((story) => story.id));
  expect(
    SHOTS.map((shot) => shot.id).filter((id) => !known.has(id)),
    "story ids missing from the Storybook build",
  ).toEqual([]);
});

async function capture(page: Page, shot: Shot, theme: "light" | "dark"): Promise<Buffer> {
  await openStory(page, shot.id, `theme:${theme}`);
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  return page.screenshot({ clip: shot.clip, animations: "disabled", caret: "hide" });
}

for (const shot of SHOTS) {
  test(shot.name, async ({ page }) => {
    await page.setViewportSize(VIEWPORTS[shot.viewport]);
    const png =
      shot.theme === "split"
        ? await splitPng(page, await capture(page, shot, "light"), await capture(page, shot, "dark"))
        : await capture(page, shot, shot.theme);
    fs.writeFileSync(path.join(IMAGES, `${shot.name}.png`), png);
  });
}

test("storybook parity board", async ({ page }) => {
  // 1440 px wide, so the three frames (the 1440p one at 30%) sit in one row; nav=0 and panel=false give them the
  // full width.
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto("/?path=/story/demo-atlas--dashboard&globals=parity:on&nav=0&panel=false");
  // The board is three frames inside the preview frame; each must show its story and have its fonts.
  const preview = page.frameLocator("#storybook-preview-iframe");
  for (const title of ["Pixel 8", "iPhone 15", "1440p"]) {
    const inner = preview.frameLocator(`iframe[title="${title}"]`);
    await expect(inner.locator("#storybook-root > *").first()).toBeVisible();
    await inner.locator("body").evaluate(async () => {
      await document.fonts.ready;
    });
  }
  await page.screenshot({
    path: path.join(IMAGES, "storybook-parity-board.png"),
    animations: "disabled",
    caret: "hide",
  });
});
