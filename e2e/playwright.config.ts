import { defineConfig } from "@playwright/test";

import { profiles } from "./devices.ts";

const env = (name: string): boolean => (process.env[name] ?? "") !== "";
const sweep = env("SWEEP");
const screenshots = env("SCREENSHOTS");
const ci = env("CI");

// Touch profiles are Chromium/WebKit only, so isMobile (no Firefox support) is safe to tie to touch.
const deviceProjects = profiles.flatMap((profile) =>
  profile.browsers.map((browserName) => {
    const name = `${profile.name} · ${browserName}`;
    return {
      name,
      testMatch: "stories.spec.ts",
      metadata: { axe: profile.axe?.includes(browserName) ?? false },
      use: {
        browserName,
        viewport: { width: profile.width, height: profile.height },
        deviceScaleFactor: profile.dpr,
        hasTouch: profile.touch,
        isMobile: profile.touch,
      },
    };
  }),
);

// Contrast under every preset needs one profile only; the device matrix is covered by stories.spec.ts.
const wide = profiles.find((profile) => profile.name === "1440p");
if (wide === undefined) {
  throw new Error("devices.ts has no 1440p profile for the presets project");
}
const presetsProject = {
  name: "presets",
  testMatch: "presets.spec.ts",
  use: {
    browserName: "chromium" as const,
    viewport: { width: wide.width, height: wide.height },
    deviceScaleFactor: wide.dpr,
  },
};

const picturesProject = {
  name: "pictures",
  testMatch: "pictures.spec.ts",
  snapshotPathTemplate: "{testDir}/pictures/{arg}{ext}",
  use: { browserName: "chromium" as const, viewport: { width: 1440, height: 900 } },
};

// The layout geometry spec runs once.
const layoutProject = {
  name: "layout · chromium",
  testMatch: "layout.spec.ts",
  use: { browserName: "chromium" as const },
};

// The demos as a visitor uses them; they run once.
const demosProject = {
  name: "demos · chromium",
  testMatch: ["atlas.spec.ts", "terminal.spec.ts"],
  use: { browserName: "chromium" as const },
};

// The width sweep is slow, so it runs alone and only with SWEEP=1.
const sweepProject = {
  name: "width sweep · chromium",
  testMatch: "sweep.spec.ts",
  use: { browserName: "chromium" as const },
};

// The README images are committed, not checked, so they have their own project and run only with SCREENSHOTS=1.
// Scale 2 gives sharp text when GitHub shows a crop at the column width.
const screenshotsProject = {
  name: "screenshots · chromium",
  testMatch: "screenshots.spec.ts",
  use: { browserName: "chromium" as const, deviceScaleFactor: 2 },
};

// The sweep and the screenshots each run alone.
let projects = [...deviceProjects, layoutProject, demosProject, presetsProject, ...(ci ? [picturesProject] : [])];
if (sweep) {
  projects = [sweepProject];
} else if (screenshots) {
  projects = [screenshotsProject];
}

// Jobs that run at the same time on one host share its network, so each one needs its own port.
const port = process.env["E2E_PORT"] ?? "6007";

// Browsers are heavy: locally run 3 at a time (override with PW_WORKERS). A CI runner has nothing else to do.
const localWorkers = Number(process.env["PW_WORKERS"] ?? "3");

export default defineConfig({
  testDir: ".",
  // Tests of one file spread over all workers and shards; each test opens its own page, so order does not matter.
  fullyParallel: true,
  workers: ci ? "100%" : localWorkers,
  forbidOnly: ci,
  reporter: ci ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: `http://localhost:${port}` },
  // Serves the static Storybook build; run `make storybook` first (`make e2e` does).
  webServer: {
    command: `pnpm --dir ../apps/docs exec vite preview --outDir storybook-static --port ${port} --strictPort`,
    url: `http://localhost:${port}/iframe.html`,
    reuseExistingServer: !ci,
  },
  projects,
});
