import fs from "node:fs";
import path from "node:path";

import { encode } from "../preset/codec.ts";
import { DEFAULT_CONFIG } from "../preset/fields.ts";
import { apply } from "./apply.ts";
import { CliError } from "./env.ts";
import type { Env } from "./env.ts";
import { installedPackages, readPackageJson } from "./package-json.ts";

const MAIN_CSS_CANDIDATES = [
  "src/index.css",
  "src/app.css",
  "src/main.css",
  "src/styles.css",
  "src/globals.css",
  "src/styles/globals.css",
  "src/app/globals.css",
  "app/globals.css",
  "app/app.css",
  "styles/globals.css",
];
const TAILWIND_IMPORT = /@import\s+["']tailwindcss["'][^;]*;/u;
const POLYMORPH_IMPORTS = ['@import "@omega24/polymorph/theme.css";', '@import "./polymorph.css";'];

export type InitOptions = {
  readonly css?: string | undefined;
  readonly preset?: string | undefined;
  readonly install?: boolean | undefined;
};

function findMainCss(cwd: string, explicit: string | undefined): string {
  const hasTailwind = (file: string): boolean => {
    const full = path.join(cwd, file);
    return fs.existsSync(full) && TAILWIND_IMPORT.test(fs.readFileSync(full, "utf8"));
  };
  const found = explicit ?? MAIN_CSS_CANDIDATES.find((file) => hasTailwind(file));
  if (found === undefined || !hasTailwind(found)) {
    throw new CliError(
      `Couldn't find your main CSS file (the one with @import "tailwindcss"). Pass it with --css <file>.`,
    );
  }
  return found;
}

/** Adds the Polymorph imports right after the Tailwind import. Idempotent. */
function addImports(env: Env, mainCss: string): void {
  const file = path.join(env.cwd, mainCss);
  const text = fs.readFileSync(file, "utf8");
  const lines = POLYMORPH_IMPORTS.filter((line) => !text.includes(line));
  if (lines.length > 0) {
    fs.writeFileSync(
      file,
      text.replace(TAILWIND_IMPORT, (match) => `${match}\n${lines.join("\n")}`),
    );
    env.log(`Added Polymorph imports to ${mainCss}.`);
  }
}

export function init(env: Env, options: InitOptions = {}): void {
  if (!installedPackages(readPackageJson(env.cwd)).has("tailwindcss")) {
    throw new CliError(
      "Tailwind CSS 4.3+ isn't installed. Set it up first (https://tailwindcss.com/docs/installation), then run init again.",
    );
  }
  const mainCss = findMainCss(env.cwd, options.css);
  addImports(env, mainCss);
  apply(env, options.preset ?? encode(DEFAULT_CONFIG), {
    css: path.posix.join(path.posix.dirname(mainCss), "polymorph.css"),
    install: options.install,
    extraPackages: ["@omega24/polymorph"],
  });
}
