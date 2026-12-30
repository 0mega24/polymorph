import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.stories.tsx"],
  core: { disableTelemetry: true },
  // react-scan must load before React renders, so it goes first; dev mode only.
  previewAnnotations: (entries, options) =>
    options.configType === "DEVELOPMENT"
      ? [fileURLToPath(new URL("react-scan.ts", import.meta.url)), ...(entries ?? [])]
      : (entries ?? []),
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      // Stories use the library source (no build needed): the paths are in tsconfig.base.json.
      resolve: { tsconfigPaths: true },
    }),
};

export default config;
