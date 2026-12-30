// README images: written to docs/images/ by `make screenshots`, only with SCREENSHOTS=1. The images are committed;
// scale 2 (sharp text when GitHub shows them at the column width) and disabled animations keep the bytes the same
// from run to run. Each image is a frame: one element of the story page with PAD on each side, in its own background.
import fs from "node:fs";
import path from "node:path";

import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { loadStories } from "./checks.ts";
import { openStory } from "./open-story.ts";

const VIEWPORTS = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };
const IMAGES = path.join(import.meta.dirname, "../docs/images");

/** Space around the content of every image, in CSS px; the frame's own background shows in it. */
const PAD = 24;
/** Space between the two panels of a pair, in CSS px; transparent. */
const GAP = 16;
/** The story's own background: the decorator's ThemeScope in .storybook/preview.tsx. */
const ROOT = "#storybook-root > *";

type Panel = {
  id: string; // story id
  theme: "light" | "dark";
  frame?: string; // CSS selector of the frame element; the decorator root by default
  hide?: string; // CSS selector of parts to leave out, so the frame shows only the top of a long page
  overlay?: string; // CSS selector of an overlay: the frame is its box grown by PAD, on the backdrop
};

type Shot = {
  name: string; // file name in docs/images, without extension
  viewport: keyof typeof VIEWPORTS;
  panels: [Panel] | [Panel, Panel]; // two panels: one image, side by side
  split?: boolean; // two panels of the same frame: left half of the first, right half of the second
};

// The content element inside the app shell's main, so the frame has no sidebar and header.
const dashboard: Panel = {
  id: "demo-atlas--dashboard",
  theme: "light",
  frame: "main > div",
  hide: "main > div > :nth-child(n+3)", // all but the alert and the stat cards
};
const board: Panel = {
  id: "demo-atlas--board",
  theme: "light",
  frame: "main > div",
  hide: "main section:nth-of-type(n+5)", // the column that wraps to a second row
};
const landing: Panel = { id: "demo-atlas--landing", theme: "light", frame: "main > div > :first-child" };
const blocks: Panel = { id: "demo-blocks--hero", theme: "light" };
const dialog: Panel = { id: "overlays-dialog--auto", theme: "dark", overlay: '[role="dialog"]' };
const theming = (story: string): Panel => ({ id: `theme-showcase--${story}`, theme: "light" });
const card = (nth: number): Panel => ({ ...theming("light-and-dark"), frame: `${ROOT} > div > :nth-child(${nth})` });

const SHOTS: Shot[] = [
  {
    name: "atlas-dashboard-desktop",
    viewport: "desktop",
    split: true,
    panels: [dashboard, { ...dashboard, theme: "dark" }],
  },
  { name: "blocks-desktop", viewport: "desktop", split: true, panels: [blocks, { ...blocks, theme: "dark" }] },
  { name: "atlas-dashboard-phone", viewport: "phone", panels: [dashboard] },
  {
    name: "atlas-board-desktop",
    viewport: "desktop",
    split: true,
    panels: [board, { ...board, theme: "dark" }],
  },
  {
    name: "atlas-board-phone",
    viewport: "phone",
    panels: [{ ...board, hide: "main section:nth-of-type(n+3)" }], // the first two columns
  },
  { name: "atlas-landing-desktop", viewport: "desktop", panels: [landing] },
  { name: "atlas-landing-phone", viewport: "phone", panels: [landing] },
  { name: "dialog-desktop", viewport: "desktop", panels: [dialog] },
  { name: "dialog-phone", viewport: "phone", panels: [dialog] },
  { name: "theming-presets", viewport: "desktop", panels: [theming("presets")] },
  { name: "theming-light-dark", viewport: "desktop", panels: [card(1), card(2)] },
  { name: "theming-nested", viewport: "desktop", panels: [theming("nested")] },
  { name: "theming-defaults", viewport: "desktop", panels: [theming("buttons"), theming("buttons-with-defaults")] },
  { name: "theming-variant", viewport: "desktop", panels: [theming("variant")] },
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

/**
 * Joins two images side by side with GAP between them; the smaller one is on a canvas of its own background (its pixel
 * 0,0, which is padding), the content at the top left.
 */
async function pairPng(page: Page, pngs: Buffer[]): Promise<Buffer> {
  const url = await page.evaluate(
    async ({ images, gap }) => {
      const bitmaps = await Promise.all(
        images.map(async (png) => {
          const response = await fetch(`data:image/png;base64,${png}`);
          return createImageBitmap(await response.blob());
        }),
      );
      // The bitmaps carry device pixels, so the gap is scaled to match.
      const gapPx = gap * window.devicePixelRatio;
      const width = Math.max(...bitmaps.map((bitmap) => bitmap.width));
      const height = Math.max(...bitmaps.map((bitmap) => bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = 2 * width + gapPx;
      canvas.height = height;
      const context = canvas.getContext("2d");
      const probe = new OffscreenCanvas(1, 1).getContext("2d");
      if (context === null || probe === null) {
        throw new Error("no 2d canvas");
      }
      for (const [index, bitmap] of bitmaps.entries()) {
        const left = index * (width + gapPx);
        probe.drawImage(bitmap, 0, 0);
        const [red = 0, green = 0, blue = 0] = probe.getImageData(0, 0, 1, 1).data;
        context.fillStyle = `rgb(${red} ${green} ${blue})`;
        context.fillRect(left, 0, width, height);
        context.drawImage(bitmap, left, 0);
      }
      return canvas.toDataURL("image/png");
    },
    { images: pngs.map((png) => png.toString("base64")), gap: GAP },
  );
  return Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
}

test("every listed story exists", () => {
  const known = new Set(loadStories().map((story) => story.id));
  expect(
    SHOTS.flatMap((shot) => shot.panels.map((panel) => panel.id)).filter((id) => !known.has(id)),
    "story ids missing from the Storybook build",
  ).toEqual([]);
});

/** One image of one panel: the frame element with PAD on each side, or an overlay's box grown by PAD. */
async function capture(page: Page, panel: Panel): Promise<Buffer> {
  await openStory(page, panel.id, `theme:${panel.theme}`);
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const options = { animations: "disabled", caret: "hide" } as const;
  if (panel.overlay !== undefined) {
    const box = await page.locator(panel.overlay).boundingBox();
    if (box === null) {
      throw new Error(`no box for ${panel.overlay}`);
    }
    const clip = { x: box.x - PAD, y: box.y - PAD, width: box.width + 2 * PAD, height: box.height + 2 * PAD };
    return page.screenshot({ ...options, clip });
  }
  const frame = panel.frame ?? ROOT;
  // The decorator root also shrinks to its story: width max-content, no min-height.
  const fit = frame === ROOT ? "width: max-content !important; min-height: 0 !important;" : "";
  // The sticky header and the fixed phone nav would paint over a frame taller than the viewport.
  const chrome = '[data-slot="app-shell-header"], [data-slot="app-shell-nav"] { visibility: hidden; }';
  const omit = panel.hide === undefined ? "" : `${panel.hide} { display: none !important; }`;
  await page.addStyleTag({ content: `${frame} { padding: ${PAD}px !important; ${fit} } ${chrome} ${omit}` });
  return page.locator(frame).screenshot(options);
}

for (const shot of SHOTS) {
  test(shot.name, async ({ page }) => {
    await page.setViewportSize(VIEWPORTS[shot.viewport]);
    const pngs: Buffer[] = [];
    for (const panel of shot.panels) {
      pngs.push(await capture(page, panel));
    }
    const [first, second] = pngs;
    if (first === undefined) {
      throw new Error("no panel");
    }
    let png = first;
    if (second !== undefined) {
      png = shot.split === true ? await splitPng(page, first, second) : await pairPng(page, pngs);
    }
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
