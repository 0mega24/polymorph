import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const source = (file: string): string =>
  fileURLToPath(new URL(`../../packages/polymorph/src/${file}`, import.meta.url));

// Uses the library source directly, like Storybook, so edits show up without a rebuild.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@omega24\/polymorph\/icons\/(?<name>.+)$/u, replacement: source("icons/adapters/$1") },
      { find: /^@omega24\/polymorph\/preset$/u, replacement: source("preset/index.ts") },
      { find: /^@omega24\/polymorph$/u, replacement: source("index.ts") },
    ],
  },
});
