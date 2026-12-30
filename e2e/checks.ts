import fs from "node:fs";

import { AxeBuilder } from "@axe-core/playwright";
import { expect } from "@playwright/test";
import type { Page, TestInfo } from "@playwright/test";

export type Story = { readonly id: string; readonly tags: readonly string[] };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Stories from the static Storybook build's index.json. */
export function loadStories(): Story[] {
  const index: unknown = JSON.parse(
    fs.readFileSync(new URL("../apps/docs/storybook-static/index.json", import.meta.url), "utf8"),
  );
  const entries = isRecord(index) && isRecord(index["entries"]) ? Object.values(index["entries"]) : [];
  return entries.flatMap((entry) => {
    if (!isRecord(entry)) {
      return [];
    }
    const { id, type, tags } = entry;
    if (type !== "story" || typeof id !== "string") {
      return [];
    }
    return [{ id, tags: Array.isArray(tags) ? tags.filter((tag) => typeof tag === "string") : [] }];
  });
}

/** The Default story of each component, else its first story. */
export function onePerComponent(stories: readonly Story[]): string[] {
  const byComponent = new Map<string, string[]>();
  for (const { id } of stories) {
    const component = id.split("--")[0] ?? id;
    byComponent.set(component, [...(byComponent.get(component) ?? []), id]);
  }
  return [...byComponent]
    .filter(([component]) => !component.startsWith("demo-"))
    .map(([component, ids]) => ids.find((id) => id === `${component}--default`) ?? ids[0] ?? component);
}

/** `globals` uses Storybook's URL format, e.g. "preset:aOtf7KZr2Cdk;theme:dark". */
export async function openStory(page: Page, id: string, globals = ""): Promise<void> {
  const suffix = globals === "" ? "" : `&globals=${globals}`;
  await page.goto(`/iframe.html?id=${id}&viewMode=story${suffix}`);
  await expect(page.locator("#storybook-root > *").first()).toBeVisible();
  // Let entry transitions (toasts, menus) finish so contrast is measured on the final colours. Looping animations
  // (spinners, skeletons) never finish, so only finite ones are awaited.
  await page.evaluate(async () => {
    // oxlint-disable-next-line promise/avoid-new -- requestAnimationFrame has no promise form
    await new Promise((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(resolve);
      });
    });
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
    await Promise.allSettled(
      finite.map(async (a) => {
        await a.finished;
      }),
    );
  });
}

/** The page must not scroll sideways. A failure names the innermost elements that stick out. */
export async function expectNoOverflow(page: Page, label = ""): Promise<void> {
  const wide = await page.evaluate(() => {
    const root = document.documentElement;
    const overflow = root.scrollWidth - root.clientWidth;
    if (overflow <= 0) {
      return [];
    }
    // Inside a scroll area an element may stick out: it does not widen the page.
    const clipped = (el: HTMLElement): boolean => {
      const parent = el.parentElement;
      return (
        parent !== null &&
        parent !== document.body &&
        (getComputedStyle(parent).overflowX !== "visible" || clipped(parent))
      );
    };
    const out = [...document.querySelectorAll<HTMLElement>("body *")].filter((el) => {
      if (clipped(el)) {
        return false;
      }
      const { left, right } = el.getBoundingClientRect();
      return right > root.clientWidth + 0.5 || left < -0.5;
    });
    const inner = out.filter((el) => !out.some((other) => other !== el && el.contains(other)));
    const names = inner.slice(0, 5).map((el) => {
      const slot = el.dataset["slot"] ?? el.getAttribute("class")?.slice(0, 60) ?? "";
      return `<${el.tagName.toLowerCase()} ${slot}> "${(el.textContent ?? "").trim().slice(0, 40)}"`;
    });
    return [`${overflow}px`, ...names];
  });
  expect(wide, `horizontal overflow ${label}`).toStrictEqual([]);
}

const INTERACTIVE =
  'button, a[href], input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [tabindex]:not([tabindex="-1"])';

/** Interactive elements must be ≥44px on touch and ≥24px (WCAG 2.5.8) with a mouse. Counts a `hit-area` ::after. */
export async function expectHitTargets(page: Page, touch: boolean): Promise<void> {
  const minimum = touch ? 44 : 24;
  // Runs in the browser, so helpers must be defined inside the callback.
  const small = await page.evaluate(
    ({ selector, min }) => {
      // oxlint-disable-next-line unicorn/consistent-function-scoping -- page.evaluate code can't reference outer scope
      const size = (el: HTMLElement): { width: number; height: number } => {
        const rect = el.getBoundingClientRect();
        const after = getComputedStyle(el, "::after");
        const pseudo = after.position === "absolute" && after.content !== "none";
        return {
          width: Math.max(rect.width, pseudo ? Number.parseFloat(after.width) : 0),
          height: Math.max(rect.height, pseudo ? Number.parseFloat(after.height) : 0),
        };
      };
      // Exempt: links inside running text (WCAG exception), explicit opt-outs, and hidden elements. An
      // aria-hidden element that cannot take focus (Radix's bubble input in a form) has pointer-events: none.
      // oxlint-disable-next-line unicorn/consistent-function-scoping -- page.evaluate code can't reference outer scope
      const exempt = (el: HTMLElement): boolean =>
        el.closest("[data-hit-exempt]") !== null ||
        (el.tagName === "A" && el.closest("p") !== null) ||
        (el.getAttribute("aria-hidden") === "true" && el.tabIndex < 0) ||
        el.getClientRects().length === 0;
      return [...document.querySelectorAll<HTMLElement>(`#storybook-root :is(${selector})`)]
        .filter((el) => !exempt(el))
        .flatMap((el) => {
          const { width, height } = size(el);
          const tooSmall = width + 0.5 < min || height + 0.5 < min;
          return tooSmall ? [`<${el.tagName.toLowerCase()}> ${Math.round(width)}×${Math.round(height)}`] : [];
        });
    },
    { selector: INTERACTIVE, min: minimum },
  );
  expect(small, `targets smaller than ${minimum}px`).toStrictEqual([]);
}

/** iOS Safari zooms into text controls under 16px. */
export async function expectNoIosZoom(page: Page): Promise<void> {
  const small = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("#storybook-root :is(input, select, textarea)")]
      .filter((el) => Number.parseFloat(getComputedStyle(el).fontSize) < 16)
      .map((el) => el.outerHTML.slice(0, 80)),
  );
  expect(small, "text controls under 16px").toStrictEqual([]);
}

/** Page-level stories (tag "page") must use the width of big screens instead of a centred phone column. */
export async function expectNoPhoneIsland(page: Page, story: Story, width: number): Promise<void> {
  if (!story.tags.includes("page") || width < 1600) {
    return;
  }
  const ratio = await page.evaluate(() => {
    const main = document.querySelector("#storybook-root main");
    return main ? main.getBoundingClientRect().width / window.innerWidth : 0;
  });
  expect(ratio, "page stories need a <main> using ≥60% of the width on xlarge/wide screens").toBeGreaterThanOrEqual(
    0.6,
  );
}

export async function expectAccessible(page: Page, rules?: readonly string[]): Promise<void> {
  const base = new AxeBuilder({ page }).include("#storybook-root");
  const builder = rules
    ? base.withRules([...rules])
    : base
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        // expectHitTargets checks target size and counts the `hit-area` ::after, which axe ignores. Axe also fails
        // targets that scroll under a fixed bar (AppShell's tab bar), so its result changes with the viewport height.
        .disableRules(["target-size"]);
  const { violations } = await builder.analyze();
  const summary = violations.map(
    (violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
  );
  expect(summary).toStrictEqual([]);
}

export const isTouch = (info: TestInfo): boolean => info.project.use.hasTouch ?? false;
export const viewportWidth = (info: TestInfo): number => info.project.use.viewport?.width ?? 0;
