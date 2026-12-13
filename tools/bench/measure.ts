// What size.ts and the bench page share: bundle an entry the way an app bundler would, compile the theme CSS with the
// candidates of that code, and measure bytes. Candidates are the string literals of the JS split on whitespace
// (Tailwind's own scanner, @tailwindcss/oxide, is not a dependency of this package).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

import { compile, optimize } from "@tailwindcss/node";
import type { PluginOption } from "vite";

import { bundleChunks, REACT, SHARED } from "../bundle/build.ts";

export type Sizes = { readonly minBytes: number; readonly gzipBytes: number; readonly brotliBytes: number };

export const here = import.meta.dirname;
const RADIX = [/^radix-ui(?:$|\/)/u, /^@radix-ui\//u];
const LITERAL = /(?<quote>["'`])(?<text>(?:\\.|(?!\k<quote>)[^\\])*)\k<quote>/gu;
// Vite lib mode keeps process.env.NODE_ENV, so React would bring its dev and prod builds. An app bundler sets it.
const PRODUCTION: PluginOption = {
  name: "production",
  config: () => ({ define: { "process.env.NODE_ENV": '"production"' } }),
};
const THEME = '@import "tailwindcss"; @import "@omega24/polymorph/theme.css";';

function noop(): void {
  // Tailwind reports the files it read; this script has no watch mode.
}

export function sizes(text: string): Sizes {
  return {
    minBytes: Buffer.byteLength(text),
    gzipBytes: zlib.gzipSync(text).length,
    brotliBytes: zlib.brotliCompressSync(text).length,
  };
}

export function diff(a: Sizes, b: Sizes): Sizes {
  return {
    minBytes: a.minBytes - b.minBytes,
    gzipBytes: a.gzipBytes - b.gzipBytes,
    brotliBytes: a.brotliBytes - b.brotliBytes,
  };
}

/** One bundle, made the same way for every row: production define, minified, one string. */
export async function code(entry: string, external: readonly RegExp[]): Promise<string> {
  const chunks = await bundleChunks(entry, external, [PRODUCTION]);
  return chunks.map((chunk) => chunk.code).join("\n");
}

export const entryFile = (name: string): string => path.join(here, "../bundle/entries", `${name}.ts`);

/** polymorph's own code of one entry: React, tailwind-merge and Radix left out. */
export async function ownCode(name: string): Promise<string> {
  const js = await code(entryFile(name), [...REACT, SHARED, ...RADIX]);
  return js;
}

type Polymorph = { own: Sizes; radix: Sizes; total: Sizes; tailwindMerge: Sizes; ownCode: string };

/** One polymorph entry, bundled three ways. Radix is its own row: it is what stays when tailwind-merge is gone. */
export async function polymorphJs(name: string): Promise<Polymorph> {
  const total = sizes(await code(entryFile(name), REACT));
  const noMerge = sizes(await code(entryFile(name), [...REACT, SHARED]));
  const own = await ownCode(name);
  return {
    own: sizes(own),
    radix: diff(noMerge, sizes(own)),
    total,
    tailwindMerge: diff(total, noMerge),
    ownCode: own,
  };
}

export function candidates(js: string): string[] {
  const words = [...js.matchAll(LITERAL)].flatMap((match) => (match.groups?.["text"] ?? "").split(/\s+/u));
  return [...new Set(words.filter((word) => word !== ""))];
}

/** Minified CSS of theme.css for these candidates. Tailwind keeps the candidates of earlier builds in a compiler, so each call makes a new one. */
export async function themeCss(words: string[]): Promise<string> {
  const compiler = await compile(THEME, { base: here, onDependency: noop });
  return optimize(compiler.build(words), { file: "bench.css", minify: true }).code;
}

export const minifyCss = (text: string): string => optimize(text, { file: "floor.css", minify: true }).code;

/** The floor CSS split by its `@case` markers: case name to CSS text. */
export function floorCss(): Map<string, string> {
  const parts = fs.readFileSync(path.join(here, "floor/floor.css"), "utf8").split(/^\/\* @case (?<name>\S+) \*\/$/mu);
  return new Map(
    Array.from({ length: (parts.length - 1) / 2 }, (_, i) => [parts[i * 2 + 1] ?? "", parts[i * 2 + 2] ?? ""]),
  );
}

// Each floor entry floor/<name>.ts has the name of its case and of its tools/bundle entry.
export const caseNames = (): string[] =>
  fs
    .readdirSync(path.join(here, "floor"))
    .flatMap((file) => (file.endsWith(".ts") ? [path.basename(file, ".ts")] : []));

/** The CSS of the bench page: theme.css for the candidates of every case, then the floor CSS. */
export async function pageCss(): Promise<string> {
  const words = new Set<string>();
  for (const name of caseNames()) {
    for (const word of candidates(await ownCode(name))) {
      words.add(word);
    }
  }
  return `${await themeCss([...words])}\n${fs.readFileSync(path.join(here, "floor/floor.css"), "utf8")}`;
}

/**
 * What an app gets from `@import "theme.css"`: its `@source "../dist"` scans every file of the built package. With
 * `folders` (paths in dist), what it gets from theme-core.css and `@source` lines for those folders only.
 */
export async function appCss(folders?: readonly string[]): Promise<string> {
  const dist = path.join(here, "../../packages/polymorph/dist");
  const files = fs
    .readdirSync(dist, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".js"))
    .filter((file) => folders === undefined || folders.some((folder) => file.startsWith(`${folder}/`)));
  const all = files.map((file) => fs.readFileSync(path.join(dist, file), "utf8")).join("\n");
  const css = await themeCss(candidates(all));
  return css;
}
