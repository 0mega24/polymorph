// The device matrix from the Toolkit plan. Single source for Playwright projects and Storybook viewports.

type Browser = "chromium" | "webkit" | "firefox";

/** `axe`: the browsers in which this profile also runs axe. Axe runs once per story per engine, not per device. */
export type Profile = {
  name: string;
  width: number;
  height: number;
  dpr: number;
  touch: boolean;
  browsers: Browser[];
  axe?: Browser[];
};

export const profiles: Profile[] = [
  // Pixel 8 reports the same CSS viewport as Pixel 7 (412×915 @ 2.625); Playwright has no Pixel 8 descriptor.
  { name: "Pixel 8", width: 412, height: 915, dpr: 2.625, touch: true, browsers: ["chromium"], axe: ["chromium"] },
  { name: "Pixel 8 landscape", width: 915, height: 412, dpr: 2.625, touch: true, browsers: ["chromium"] },
  // iPhone sizes are the visible area with Safari's bars, matching Playwright's iPhone 15 descriptors.
  { name: "iPhone 15", width: 393, height: 659, dpr: 3, touch: true, browsers: ["webkit"], axe: ["webkit"] },
  { name: "iPhone 15 landscape", width: 734, height: 343, dpr: 3, touch: true, browsers: ["webkit"] },
  {
    name: "1080p",
    width: 1920,
    height: 1080,
    dpr: 1,
    touch: false,
    browsers: ["chromium", "firefox"],
    axe: ["firefox"],
  },
  { name: "1080p laptop 150%", width: 1280, height: 720, dpr: 1.5, touch: false, browsers: ["chromium"] },
  { name: "1440p", width: 2560, height: 1440, dpr: 1, touch: false, browsers: ["chromium", "webkit"] },
  { name: "4K 200%", width: 1920, height: 1080, dpr: 2, touch: false, browsers: ["chromium"] },
  { name: "4K 150%", width: 2560, height: 1440, dpr: 1.5, touch: false, browsers: ["chromium"] },
  { name: "4K 100%", width: 3840, height: 2160, dpr: 1, touch: false, browsers: ["chromium"] },
];
