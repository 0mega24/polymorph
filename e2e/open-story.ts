// Opens a story: `openStory` loads the page, `showStory` switches the page that `lookTest` keeps open.
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

/** Playwright's own default, for a project that sets no viewport. */
const DEFAULT_VIEWPORT = { width: 1280, height: 720 };

/**
 * A test whose `page` stays open for the next one: Storybook loads once per worker, not once per story, which was most
 * of the run time. Only for tests that look and do not touch. A failure starts a new worker, so with a new page.
 */
export const lookTest = test.extend<object, { openPage: Page }>({
  openPage: [
    async ({ browser }, provide, { project }) => {
      const {
        baseURL = "",
        viewport = DEFAULT_VIEWPORT,
        deviceScaleFactor = 1,
        hasTouch = false,
        isMobile = false,
      } = project.use;
      // Firefox has no isMobile, not even as false.
      const mobile = isMobile ? { isMobile } : {};
      const context = await browser.newContext({ baseURL, viewport, deviceScaleFactor, hasTouch, ...mobile });
      await provide(await context.newPage());
      await context.close();
    },
    { scope: "worker" },
  ],
  page: async ({ openPage }, provide) => {
    await provide(openPage);
  },
});

/** Entry transitions (toasts, menus) must finish, so contrast is measured on the final colours. */
async function settle(page: Page): Promise<void> {
  await expect(page.locator("#storybook-root > *").first()).toBeVisible();
  await page.evaluate(async () => {
    // oxlint-disable-next-line promise/avoid-new -- requestAnimationFrame has no promise form
    await new Promise((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(resolve);
      });
    });
    // Looping animations (spinners, skeletons) never finish, so only finite ones are awaited.
    const finite = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
    await Promise.allSettled(
      finite.map(async (a) => {
        await a.finished;
      }),
    );
  });
}

/** `globals` uses Storybook's URL format, e.g. "preset:aOtf7KZr2Cdk;theme:dark". */
export async function openStory(page: Page, id: string, globals = ""): Promise<void> {
  const suffix = globals === "" ? "" : `&globals=${globals}`;
  await page.goto(`/iframe.html?id=${id}&viewMode=story${suffix}`);
  await settle(page);
}

type Channel = {
  on: (event: string, listener: (payload: unknown) => void) => void;
  off: (event: string, listener: (payload: unknown) => void) => void;
  emit: (event: string, payload: unknown) => void;
};
declare global {
  // oxlint-disable-next-line no-underscore-dangle -- Storybook's name
  var __STORYBOOK_ADDONS_CHANNEL__: Channel;
}

type Next = { id: string; globals: Record<string, string>; same: boolean };

/** Runs in the browser: asks Storybook for the story the way its sidebar and toolbar do, and waits for the render. */
async function requestStory({ id, globals, same }: Next): Promise<void> {
  // oxlint-disable-next-line no-underscore-dangle -- Storybook's name
  const channel = globalThis.__STORYBOOK_ADDONS_CHANNEL__;
  const failures = ["storyErrored", "storyThrewException", "storyMissing"];
  // oxlint-disable-next-line promise/avoid-new -- the channel has no promise form
  await new Promise<void>((resolve, reject) => {
    const fail = (reason: unknown): void => {
      reject(new Error(`${id} did not render: ${JSON.stringify(reason)}`));
    };
    const rendered = (story: unknown): void => {
      if (story !== id) {
        return;
      }
      channel.off("storyRendered", rendered);
      for (const event of failures) {
        channel.off(event, fail);
      }
      resolve();
    };
    channel.on("storyRendered", rendered);
    for (const event of failures) {
      channel.on(event, fail);
    }
    channel.emit("updateGlobals", { globals });
    if (!same) {
      channel.emit("setCurrentStory", { storyId: id, viewMode: "story" });
    }
  });
  window.scrollTo(0, 0);
}

/** Like `openStory`, but switches the story when Storybook is already open in the page. */
export async function showStory(page: Page, id: string, globals = ""): Promise<void> {
  const current = page.url().startsWith("http") ? new URL(page.url()).searchParams.get("id") : null;
  if (current === null) {
    await openStory(page, id, globals);
    return;
  }
  const pairs = globals.split(";").filter(Boolean);
  const values = pairs.map((pair) => pair.split(":")).map(([key = "", value = ""]) => [key, value] as const);
  await page.evaluate(requestStory, { id, globals: Object.fromEntries<string>(values), same: current === id });
  await settle(page);
}
