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
      resolve: {
        // Exact match only: stories use the library source (no build needed), while
        // `@omega24/polymorph/theme.css` still resolves through the package's exports.
        alias: [
          {
            find: /^@omega24\/polymorph\/icons\/(?<name>.+)$/u,
            replacement: fileURLToPath(new URL("../../../packages/polymorph/src/icons/adapters/$1", import.meta.url)),
          },
          {
            find: /^@omega24\/polymorph\/map-frame$/u,
            replacement: fileURLToPath(
              new URL("../../../packages/polymorph/src/components/map-frame/map-frame.tsx", import.meta.url),
            ),
          },
          {
            find: /^@omega24\/polymorph\/preset$/u,
            replacement: fileURLToPath(new URL("../../../packages/polymorph/src/preset/index.ts", import.meta.url)),
          },
          {
            find: /^@omega24\/polymorph$/u,
            replacement: fileURLToPath(new URL("../../../packages/polymorph/src/index.ts", import.meta.url)),
          },
        ],
      },
    }),
};

export default config;
