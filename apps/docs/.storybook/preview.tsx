import { ThemeScope } from "@omega24/polymorph";
import type { Decorator, Preview } from "@storybook/react-vite";

import { profiles } from "../../../e2e/devices.ts";
import { presets } from "../../../e2e/presets.ts";
import { ParityBoard } from "./parity-board.tsx";

import "../styles.css";

const DEFAULT_PRESET = presets["Default"] ?? "";

/** Storybook globals are untyped; read one as a string with a fallback. */
const globalString = (value: unknown, fallback: string): string =>
  typeof value === "string" && value !== "" ? value : fallback;

/** Wraps every story in the chosen preset and light/dark mode (toolbar, or `globals=` in the URL). */
const withTheme: Decorator = (Story, { globals }) => (
  <ThemeScope
    preset={globalString(globals["preset"], DEFAULT_PRESET)}
    className={`${globalString(globals["theme"], "light")} min-h-dvh bg-background p-4 text-foreground`}
  >
    <Story />
  </ThemeScope>
);

const withParity: Decorator = (Story, { globals, id }) => {
  if (globals["parity"] !== "on") {
    return <Story />;
  }
  const preset = globalString(globals["preset"], DEFAULT_PRESET);
  const theme = globalString(globals["theme"], "light");
  return <ParityBoard storyId={id} globals={`parity:off;preset:${preset};theme:${theme}`} />;
};

const viewports = Object.fromEntries(
  profiles.map((profile) => [
    profile.name,
    {
      name: profile.name,
      styles: { width: `${profile.width}px`, height: `${profile.height}px` },
      type: profile.touch ? "mobile" : "desktop",
    },
  ]),
);

const preview: Preview = {
  decorators: [withTheme, withParity],
  globalTypes: {
    preset: {
      description: "Preset code",
      toolbar: {
        title: "Preset",
        icon: "paintbrush",
        items: Object.entries(presets).map(([title, value]) => ({ title, value })),
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Light or dark",
      toolbar: { title: "Theme", icon: "mirror", items: ["light", "dark"], dynamicTitle: true },
    },
    parity: {
      description: "Show the story on phones and 1440p side by side",
      toolbar: {
        title: "Parity board",
        icon: "mobile",
        items: [
          { title: "Single view", value: "off" },
          { title: "Parity board", value: "on" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { preset: DEFAULT_PRESET, theme: "light", parity: "off" },
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
};

export default preview;
