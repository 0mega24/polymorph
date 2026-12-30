import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { expectAccessible, expectNoOverflow, loadStories, onePerComponent } from "./checks.ts";
import { lookTest, openStory, showStory } from "./open-story.ts";
import { presets } from "./presets.ts";

// One story per component, and every demo page, under 12 presets × light/dark: no contrast failures, no overflow.
// Runs only in the "presets" project (1440p, Chromium); see playwright.config.ts. One test per story and theme
// (12 page loads) stays well inside the 30 s timeout on a loaded runner, and the shards split it more evenly.
const all = loadStories();
const ids = [...onePerComponent(all), ...all.filter((story) => story.tags.includes("page")).map((story) => story.id)];

for (const id of new Set(ids)) {
  for (const theme of ["light", "dark"]) {
    lookTest(`${id} ${theme} across presets`, async ({ page }) => {
      for (const [name, code] of Object.entries(presets)) {
        await test.step(name, async () => {
          await showStory(page, id, `preset:${code};theme:${theme}`);
          await expectNoOverflow(page, `${name} ${theme}`);
          await expectAccessible(page, ["color-contrast"]);
        });
      }
    });
  }
}

// The toolbar globals must reach the story and the overlays that portal to <body>.
const PORTAL = "[role=dialog], [role=alertdialog], [role=menu], [role=tooltip], [data-slot$='-content']";
const STYLE_PROPS = ["borderTopLeftRadius", "fontFamily", "backgroundColor", "color"] as const;
type Styles = Record<string, string>;

const measure = async (page: Page, selector: string): Promise<Styles> => {
  const el = page.locator(selector).first();
  await expect(el).toBeVisible();
  return el.evaluate((node, props) => {
    const style = getComputedStyle(node);
    return Object.fromEntries(props.map((prop) => [prop, style[prop]]));
  }, STYLE_PROPS);
};

const measureStory = async (page: Page, story: { id: string; phone?: boolean }, globals: string) => {
  const { id } = story;
  await openStory(page, id, globals);
  if (story.phone === true) {
    // The site header's sheet menu portals to <body>, outside the story scope.
    await page.locator("#storybook-root button").last().click();
  }
  const trigger = await measure(page, "#storybook-root :is(button, a):visible");
  // The Button has no portal: its own trigger is the only part to check.
  return { trigger, portal: id.startsWith("components-") ? trigger : await measure(page, PORTAL) };
};

const themedStories = [
  { id: "components-button--default" },
  { id: "overlays-dialog--auto" },
  { id: "overlays-popover--default" },
  { id: "overlays-dropdown-menu--default" },
  { id: "overlays-sheet--end", skip: ["borderTopLeftRadius"] }, // a sheet has square corners
  { id: "overlays-tooltip--default" },
  { id: "overlays-alert-dialog--auto" },
  { id: "layout-site-header--sheet-menu", phone: true, skip: ["borderTopLeftRadius"] }, // ghost menu button, square sheet
];

const base = { preset: presets["Default"] ?? "", theme: "light" };
const choices = [
  { globals: { preset: presets["Round comfortable"] ?? "" }, props: ["borderTopLeftRadius"] },
  { globals: { type: "swiss" }, props: ["fontFamily"] },
  { globals: { shape: "swiss" }, props: ["borderTopLeftRadius"] },
  { globals: { palette: "riso" }, props: ["backgroundColor", "color"] },
  { globals: { theme: "dark" }, props: ["backgroundColor", "color"] },
] as const;
const url = (globals: Record<string, string>) =>
  Object.entries({ ...base, ...globals })
    .map(([key, value]) => `${key}:${value}`)
    .join(";");

test("toolbar globals reach the story and its portals", async ({ page }) => {
  for (const story of themedStories) {
    const phone = story.phone === true;
    await page.setViewportSize(phone ? { width: 390, height: 844 } : { width: 1440, height: 900 });
    const before = await measureStory(page, story, url({}));
    for (const choice of choices) {
      await test.step(`${story.id} ${url(choice.globals)}`, async () => {
        const after = await measureStory(page, story, url(choice.globals));
        const props = choice.props.filter((prop) => !(story.skip ?? []).includes(prop));
        for (const part of ["trigger", "portal"] as const) {
          const changed = props.some((prop) => after[part][prop] !== before[part][prop]);
          expect
            .soft(
              changed || props.length === 0,
              `${story.id} ${part} ignores ${props.join(", ")} of ${url(choice.globals)}`,
            )
            .toBe(true);
        }
      });
    }
  }
});

test("every Button control changes the rendered Button", async ({ page }) => {
  const story = "components-button--default";
  await page.goto(`/?path=/story/${story}`);
  await expect(page.locator(".docblock-argstable-body tr").first()).toBeVisible();
  const names = await page.locator(".docblock-argstable-body tr td:first-child").allInnerTexts();
  const offered = names.map((name) => name.trim());
  expect(offered).toEqual(expect.arrayContaining(["children", "variant", "size", "disabled"]));
  expect(offered, "asChild only works on the AsLink story").not.toContain("asChild");

  // Drive the real controls, then read the Button in the preview iframe.
  const button = page.frameLocator("#storybook-preview-iframe").locator("#storybook-root button").first();
  for (const variant of ["outline", "ghost", "destructive"]) {
    await page.locator("#control-variant").selectOption(variant);
    await expect(button).toHaveAttribute("data-variant", variant);
  }
  // Heights scale with the root font size, so compare with the default (md) height.
  const height = async () => {
    const box = await button.boundingBox();
    return box?.height ?? 0;
  };
  const medium = await height();
  await page.locator("#control-size").selectOption("sm");
  await expect.poll(height).toBeLessThan(medium);
  await page.locator("#control-size").selectOption("lg");
  await expect.poll(height).toBeGreaterThan(medium);
  await page.locator("#set-disabled").click(); // an unset boolean shows this button first
  await page.locator("label[for=control-disabled]").click();
  await expect(button).toBeDisabled();
});
