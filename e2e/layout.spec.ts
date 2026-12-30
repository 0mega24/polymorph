// Layout geometry: the layout parts measured on their stories at four widths, in one browser (Chromium).
// A centred child's box centre equals its container's centre, gaps equal the spacing token, and no child
// sits outside its parent. Tolerance 1 px (subpixel layout and rounding).
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { openStory } from "./open-story.ts";

const WIDTHS = [320, 768, 1440, 3840] as const;
const HEIGHT = 900;
const TOLERANCE = 1;

type Box = { x: number; y: number; width: number; height: number };
type Measure = { parent: Box; children: Box[]; rowGap: number; columnGap: number; token: number };

/** The first element with the data-slot, its child boxes, its computed gaps, and the px value of a CSS length. */
async function measure(page: Page, slot: string, token = "0px"): Promise<Measure> {
  const result = await page.evaluate(
    ({ name, length }) => {
      const el = document.querySelector(`[data-slot="${name}"]`);
      if (!(el instanceof HTMLElement)) {
        throw new TypeError(`no [data-slot="${name}"] in the story`);
      }
      // oxlint-disable-next-line unicorn/consistent-function-scoping -- page.evaluate code can't reference outer scope
      const box = (node: Element) => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return { x, y, width, height };
      };
      // The token resolves in the part's own scope (presets may set --spacing or --pm-gutter there).
      // all:initial keeps the part's child rules (min-width, basis) off the probe; custom properties still inherit.
      const probe = document.createElement("div");
      probe.style.cssText = `all:initial;position:absolute;visibility:hidden;width:${length}`;
      el.append(probe);
      const tokenPx = probe.getBoundingClientRect().width;
      probe.remove();
      const style = getComputedStyle(el);
      return {
        parent: box(el),
        children: [...el.children].map((child) => box(child)),
        rowGap: Number.parseFloat(style.rowGap) || 0,
        columnGap: Number.parseFloat(style.columnGap) || 0,
        token: tokenPx,
      };
    },
    { name: slot, length: token },
  );
  return result;
}

/** The content box of the Center's parent: the space the column is centred in. */
async function centerContainer(page: Page): Promise<Box> {
  const result = await page.evaluate(() => {
    const parent = document.querySelector('[data-slot="center"]')?.parentElement;
    if (!parent) {
      throw new TypeError("Center has no parent");
    }
    const rect = parent.getBoundingClientRect();
    const style = getComputedStyle(parent);
    const left = Number.parseFloat(style.paddingLeft);
    const right = Number.parseFloat(style.paddingRight);
    return { x: rect.x + left, y: rect.y, width: rect.width - left - right, height: rect.height };
  });
  return result;
}

const centre = (box: Box): { x: number; y: number } => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

function expectInside({ parent, children }: Measure): void {
  for (const child of children) {
    expect(child.x, "child starts before its parent").toBeGreaterThanOrEqual(parent.x - TOLERANCE);
    expect(child.y, "child starts above its parent").toBeGreaterThanOrEqual(parent.y - TOLERANCE);
    expect(child.x + child.width, "child ends after its parent").toBeLessThanOrEqual(
      parent.x + parent.width + TOLERANCE,
    );
    expect(child.y + child.height, "child ends below its parent").toBeLessThanOrEqual(
      parent.y + parent.height + TOLERANCE,
    );
  }
}

/** Children grouped in rows by their top edge. */
function rowsOf(children: Box[]): Box[][] {
  const rows: Box[][] = [];
  for (const child of children) {
    const row = rows.find((other) => Math.abs((other[0]?.y ?? 0) - child.y) <= TOLERANCE);
    if (row) {
      row.push(child);
    } else {
      rows.push([child]);
    }
  }
  return rows;
}

function expectGapsInRows(rows: Box[][], token: number, rtl: boolean): void {
  for (const row of rows) {
    const sorted = row.toSorted((first, second) => (rtl ? second.x - first.x : first.x - second.x));
    for (const [index, box] of sorted.slice(1).entries()) {
      const before = sorted[index] ?? box;
      const gap = rtl ? before.x - (box.x + box.width) : box.x - (before.x + before.width);
      expect(Math.abs(gap - token), `gap in a row: ${gap}px`).toBeLessThanOrEqual(TOLERANCE);
    }
  }
}

function expectGapsBetweenRows(rows: Box[][], token: number): void {
  for (const [index, row] of rows.slice(1).entries()) {
    const above = rows[index] ?? row;
    const gap = Math.min(...row.map((box) => box.y)) - Math.max(...above.map((box) => box.y + box.height));
    expect(Math.abs(gap - token), `gap between rows: ${gap}px`).toBeLessThanOrEqual(TOLERANCE);
  }
}

/** The gap inside a row and between rows must equal the token. */
function expectGaps(geo: Measure, rtl = false): void {
  expect(geo.columnGap || geo.rowGap, "the gap is the spacing token").toBeCloseTo(geo.token, 0);
  const rows = rowsOf(geo.children);
  expectGapsInRows(rows, geo.token, rtl);
  expectGapsBetweenRows(rows, geo.token);
}

function expectCentred(child: Box, parent: Box, axes: "x" | "xy"): void {
  expect(Math.abs(centre(child).x - centre(parent).x), "horizontal centre").toBeLessThanOrEqual(TOLERANCE);
  if (axes === "xy") {
    expect(Math.abs(centre(child).y - centre(parent).y), "vertical centre").toBeLessThanOrEqual(TOLERANCE);
  }
}

const spacing = (steps: number): string => `calc(var(--spacing) * ${steps})`;

const GAPPED = [
  ["Stack", "layout-stack--default", "stack", spacing(4)],
  ["Cluster", "layout-cluster--default", "cluster", spacing(2)],
  ["Switcher", "layout-switcher--default", "switcher", spacing(4)],
  ["Grid", "layout-grid--default", "grid", "var(--pm-gutter, 1rem)"],
  ["SidebarLayout", "layout-sidebarlayout--default", "sidebar-layout", spacing(4)],
] as const;

// The parts that change their columns with the room they have, and need no help from the parent for it.
const NARROW = 320;
const WIDE = 1440;
const COLUMNS = [
  ["layout-tile-grid--two-columns", 2],
  ["layout-tile-grid--three-columns", 3],
  ["layout-tile-grid--four-columns", 4],
] as const;

for (const [story, count] of COLUMNS) {
  test(`TileGrid: ${count} columns with room, one without`, async ({ page }) => {
    await page.setViewportSize({ width: WIDE, height: HEIGHT });
    await openStory(page, story);
    const wide = await measure(page, "tile-grid", "var(--pm-gutter, 1rem)");
    expect(rowsOf(wide.children)[0]).toHaveLength(count);
    expectGaps(wide);
    await page.setViewportSize({ width: NARROW, height: HEIGHT });
    const narrow = await measure(page, "tile-grid");
    expect(rowsOf(narrow.children)[0]).toHaveLength(1);
    expectInside(narrow);
  });
}

test("DatedRow: the detail has its own column with room, and sits under the title without", async ({ page }) => {
  await page.setViewportSize({ width: WIDE, height: HEIGHT });
  await openStory(page, "components-datedlist--default");
  const wide = await measure(page, "dated-row");
  expect(new Set(wide.children.map((child) => child.x)).size).toBe(3);
  await page.setViewportSize({ width: NARROW, height: HEIGHT });
  const narrow = await measure(page, "dated-row");
  expect(new Set(narrow.children.map((child) => child.x)).size).toBe(2);
  expectInside(narrow);
});

for (const width of WIDTHS) {
  test.describe(`${width}px`, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width, height: HEIGHT });
    });

    test("Center: the column's centre is its container's centre", async ({ page }) => {
      await openStory(page, "layout-center--prose");
      const geo = await measure(page, "center");
      expectCentred(geo.parent, await centerContainer(page), "x");
      expectInside(geo);
    });

    test("Cover: a lone child sits in the centre", async ({ page }) => {
      await openStory(page, "layout-cover--only-child");
      const geo = await measure(page, "cover");
      expect(geo.children).toHaveLength(1);
      // The padding is the same on every side, so the content box and the border box share a centre.
      expectCentred(geo.children[0] ?? geo.parent, geo.parent, "xy");
      expectInside(geo);
    });

    test("Frame: the media fills the frame at its ratio", async ({ page }) => {
      await openStory(page, "layout-frame--default");
      const geo = await measure(page, "frame");
      expect(geo.parent.width / geo.parent.height).toBeCloseTo(16 / 9, 1);
      for (const child of geo.children) {
        expect(Math.abs(child.width - geo.parent.width)).toBeLessThanOrEqual(TOLERANCE);
        expect(Math.abs(child.height - geo.parent.height)).toBeLessThanOrEqual(TOLERANCE);
      }
      expectInside(geo);
    });

    for (const [name, story, slot, token] of GAPPED) {
      test(`${name}: gaps equal the token and children stay inside`, async ({ page }) => {
        await openStory(page, story);
        const geo = await measure(page, slot, token);
        expectGaps(geo);
        expectInside(geo);
      });
    }

    test("Cluster in right-to-left: gaps equal the token", async ({ page }) => {
      await openStory(page, "layout-cluster--right-to-left");
      const geo = await measure(page, "cluster", spacing(2));
      expectGaps(geo, true);
      expectInside(geo);
    });
  });
}
