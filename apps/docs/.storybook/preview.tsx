import { ThemeScope } from "@omega24/polymorph";
import { LOOK_PALETTES, SHAPES, TYPES } from "@omega24/polymorph/preset";
import type { Decorator, Preview } from "@storybook/react-vite";

import { profiles } from "../../../e2e/devices.ts";
import { presets } from "../../../e2e/presets.ts";
import { ParityBoard } from "./parity-board.tsx";
import { DEFAULT_PRESET, globalString, presetCode } from "./preset-code.ts";
import { ThemeBody } from "./theme-body.tsx";

import "../styles.css";

/** Wraps every story in the chosen preset and light/dark mode (toolbar, or `globals=` in the URL). */
const withTheme: Decorator = (Story, { globals }) => {
  const preset = presetCode(globals);
  const mode = globalString(globals["theme"], "light");
  return (
    <ThemeScope preset={preset} className={`${mode} min-h-dvh bg-background p-4 text-foreground`}>
      <ThemeBody preset={preset} mode={mode} />
      <Story />
    </ThemeScope>
  );
};

const withParity: Decorator = (Story, { globals, id }) => {
  if (globals["parity"] !== "on") {
    return <Story />;
  }
  const theme = globalString(globals["theme"], "light");
  return <ParityBoard storyId={id} globals={`parity:off;preset:${presetCode(globals)};theme:${theme}`} />;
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
    type: {
      description: "Type paradigm (overrides the preset's)",
      toolbar: { title: "Type", icon: "paragraph", items: [...TYPES], dynamicTitle: true },
    },
    shape: {
      description: "Shape paradigm (overrides the preset's)",
      toolbar: { title: "Shape", icon: "box", items: [...SHAPES], dynamicTitle: true },
    },
    palette: {
      description: "Look palette (overrides the preset's colours)",
      toolbar: {
        title: "Palette",
        icon: "paintbrush",
        items: ["default", ...Object.keys(LOOK_PALETTES)],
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
  initialGlobals: {
    preset: DEFAULT_PRESET,
    type: "default",
    shape: "default",
    palette: "default",
    theme: "light",
    parity: "off",
  },
  parameters: { layout: "fullscreen", viewport: { options: viewports } },
};

export default preview;
