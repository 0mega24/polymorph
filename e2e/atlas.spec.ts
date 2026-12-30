// The Atlas demo as a visitor uses it: tasks are made, edited, moved, deleted and still there after a reload.
import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

const BOARD = "/atlas/index.html#board";
const column = (page: Page, name: string): Locator => page.getByRole("region", { name });
const card = (page: Page, title: string): Locator => page.getByRole("button", { name: `Move ${title}` });

test.beforeEach(async ({ page }) => {
  await page.goto(BOARD);
});

test("a new task is on the board after a reload", async ({ page }) => {
  await page.getByRole("button", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Write the changelog");
  await page.getByRole("button", { name: "More points" }).click();
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(column(page, "To do")).toContainText("Write the changelog");
  await page.reload();
  await expect(column(page, "To do")).toContainText("Write the changelog");
  await expect(column(page, "To do")).toContainText("2 pt");
});

test("an edit shows on the card, and a deleted task comes back with undo", async ({ page }) => {
  await page.getByRole("button", { name: /^Billing page redesign/u }).click();
  await page.getByLabel("Title").fill("Billing page, second try");
  await page.getByLabel("Status").selectOption("done");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(column(page, "Done")).toContainText("Billing page, second try");

  await page.getByRole("button", { name: /^Billing page, second try/u }).click();
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(card(page, "Billing page, second try")).toHaveCount(0);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(card(page, "Billing page, second try")).toBeVisible();
});

/** A point in the middle of the element's width, and at this part of its height. */
const pointOn = async (target: Locator, part: number): Promise<{ x: number; y: number }> => {
  const box = await target.boundingBox();
  return { x: (box?.x ?? 0) + (box?.width ?? 0) / 2, y: (box?.y ?? 0) + (box?.height ?? 0) * part };
};

test("a task moves with the mouse, to the place under it", async ({ page }) => {
  const target = await pointOn(card(page, "Bottom sheet for filters on phones"), 0.25);
  await card(page, "Share a view as a link").hover();
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 8 });
  await page.mouse.up();
  const items = column(page, "In progress").getByRole("listitem");
  await expect(items.nth(0)).toContainText("Share a view as a link");
  await expect(items.nth(1)).toContainText("Bottom sheet for filters");
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true });

  test("a task moves with a finger, and the page does not scroll away", async ({ page }) => {
    const from = await pointOn(card(page, "Share a view as a link"), 0.5);
    const target = await pointOn(card(page, "Bottom sheet for filters on phones"), 0.25);
    const touch = await page.context().newCDPSession(page);
    const send = async (type: "touchStart" | "touchMove" | "touchEnd", y?: number): Promise<void> => {
      await touch.send("Input.dispatchTouchEvent", { type, touchPoints: y === undefined ? [] : [{ x: from.x, y }] });
    };
    await send("touchStart", from.y);
    for (const part of [0.25, 0.5, 0.75, 1]) {
      await send("touchMove", from.y + (target.y - from.y) * part);
    }
    await send("touchEnd");
    await expect(column(page, "In progress").getByRole("listitem").nth(0)).toContainText("Share a view as a link");
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });
});

test("arrow keys move a task and keep the focus on it", async ({ page }) => {
  const handle = card(page, "Offline mode for the inbox");
  await handle.focus();
  await page.keyboard.press("ArrowDown");
  await expect(column(page, "To do").getByRole("listitem").nth(1)).toContainText("Offline mode");
  await page.keyboard.press("ArrowRight");
  await expect(column(page, "In progress")).toContainText("Offline mode");
  await expect(handle).toBeFocused();
});

test("search shows only the tasks that match", async ({ page }) => {
  await page.getByRole("searchbox", { name: "Search tasks" }).fill("chiara 4k");
  await expect(page.getByRole("listitem")).toHaveCount(1);
  await expect(page.getByRole("listitem")).toContainText("4K layout");
});

test("the dashboard counts the tasks of the board", async ({ page }) => {
  await card(page, "Rate-limit the export API").focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(page.getByText("4 of 10 tasks done")).toBeVisible();
  await expect(page.getByText("Nothing is stuck")).toBeVisible();
});

test("a theme change shows at once, and its link opens the same theme for someone else", async ({ page, browser }) => {
  const button = page.getByRole("button", { name: "New task" });
  const before = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.getByRole("button", { name: "Theme" }).click();
  await page.getByRole("slider", { name: /^Brand hue/u }).press("Home");

  const context = await browser.newContext();
  const visitor = await context.newPage();
  await visitor.goto(page.url());
  const theirs = await visitor
    .getByRole("button", { name: "New task" })
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  await context.close();

  expect(theirs).not.toBe(before);
  // The open sheet hides the page from roles, so look at the element behind it.
  await expect(page.locator("main button", { hasText: "New task" })).toHaveCSS("background-color", theirs);
});

test("broken saved data gives the sample tasks", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("atlas-tasks", '[{"id":1}]');
  });
  await page.reload();
  await expect(page.getByRole("listitem")).toHaveCount(10);
});
