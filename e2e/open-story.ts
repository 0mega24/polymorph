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
  /** The payload of the last such event. */
  last: (event: string) => unknown;
};
declare global {
  // oxlint-disable-next-line no-underscore-dangle -- Storybook's name
  var __STORYBOOK_ADDONS_CHANNEL__: Channel;
}

type Request = { event: string; payload: unknown; id: string };

/** Runs in the browser: sends an event to Storybook, the way its sidebar and toolbar do, and waits for the story `id`. */
async function requestRender({ event, payload, id }: Request): Promise<void> {
  // oxlint-disable-next-line no-underscore-dangle -- Storybook's name
  const channel = globalThis.__STORYBOOK_ADDONS_CHANNEL__;
  const failures = ["storyErrored", "storyThrewException", "storyMissing"];
  // oxlint-disable-next-line promise/avoid-new -- the channel has no promise form
  await new Promise<void>((resolve, reject) => {
    const fail = (reason: unknown): void => {
      reject(new Error(`${id} did not render: ${JSON.stringify(reason)}`));
    };
    // Not "storyRendered": Storybook reloads the page when the next request comes before the story has finished.
    const finished = (result: unknown): void => {
      if (typeof result !== "object" || result === null || !("storyId" in result) || result.storyId !== id) {
        return;
      }
      channel.off("storyFinished", finished);
      for (const failure of failures) {
        channel.off(failure, fail);
      }
      resolve();
    };
    channel.on("storyFinished", finished);
    for (const failure of failures) {
      channel.on(failure, fail);
    }
    channel.emit(event, payload);
  });
  window.scrollTo(0, 0);
}

/** Like `openStory`, but switches the story when Storybook is already open in the page. */
export async function showStory(page: Page, id: string, globals = ""): Promise<void> {
  const current = page.url().startsWith("http") ? new URL(page.url()).searchParams.get("id") : null;
  if (current === null) {
    await openStory(page, id, globals);
    // oxlint-disable-next-line no-underscore-dangle -- Storybook's name
    await page.waitForFunction(() => globalThis.__STORYBOOK_ADDONS_CHANNEL__.last("storyFinished") !== undefined);
    return;
  }
  // One at a time: new globals render the current story again.
  if (globals !== "") {
    const values = globals.split(";").map((pair) => pair.split(":"));
    const payload = { globals: Object.fromEntries<string>(values.map(([key = "", value = ""]) => [key, value])) };
    await page.evaluate(requestRender, { event: "updateGlobals", payload, id: current });
  }
  if (current !== id) {
    const payload = { storyId: id, viewMode: "story" };
    await page.evaluate(requestRender, { event: "setCurrentStory", payload, id });
  }
  await settle(page);
}
