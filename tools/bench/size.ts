// Size metric: JS and CSS bytes (minified, gzip, brotli) for each case, polymorph and floor, bundled and compiled
// the same way as tools/bundle. Candidates for Tailwind are the string literals of the polymorph JS split on
// whitespace (Tailwind's own scanner, @tailwindcss/oxide, is not a dependency of this package). Writes results/size.json.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

import { compile, optimize } from "@tailwindcss/node";
import type { PluginOption } from "vite";

import { bundleChunks, REACT, SHARED } from "../bundle/build.ts";
import { writeResult } from "./common.ts";

type Sizes = { readonly minBytes: number; readonly gzipBytes: number; readonly brotliBytes: number };

const here = import.meta.dirname;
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

function sizes(text: string): Sizes {
  return {
    minBytes: Buffer.byteLength(text),
    gzipBytes: zlib.gzipSync(text).length,
    brotliBytes: zlib.brotliCompressSync(text).length,
  };
}

function diff(a: Sizes, b: Sizes): Sizes {
  return {
    minBytes: a.minBytes - b.minBytes,
    gzipBytes: a.gzipBytes - b.gzipBytes,
    brotliBytes: a.brotliBytes - b.brotliBytes,
  };
}

async function code(entry: string, external: readonly RegExp[], plugins: PluginOption[] = []): Promise<string> {
  const chunks = await bundleChunks(entry, external, plugins);
  return chunks.map((chunk) => chunk.code).join("\n");
}

type Polymorph = { own: Sizes; radix: Sizes; total: Sizes; tailwindMerge: Sizes; ownCode: string };

/** One polymorph entry, bundled three ways. Radix is its own row: it is what stays when tailwind-merge is gone. */
async function polymorphJs(name: string): Promise<Polymorph> {
  const entry = path.join(here, "../bundle/entries", `${name}.ts`);
  const total = sizes(await code(entry, REACT));
  const noMerge = sizes(await code(entry, [...REACT, SHARED]));
  const ownCode = await code(entry, [...REACT, SHARED, ...RADIX]);
  const own = sizes(ownCode);
  return { own, radix: diff(noMerge, own), total, tailwindMerge: diff(total, noMerge), ownCode };
}

function candidates(js: string): string[] {
  const words = [...js.matchAll(LITERAL)].flatMap((match) => (match.groups?.["text"] ?? "").split(/\s+/u));
  return [...new Set(words.filter((word) => word !== ""))];
}

/** Tailwind keeps the candidates of earlier builds in a compiler, so each CSS size gets a new one. */
async function themeCss(words: string[]): Promise<Sizes> {
  const compiler = await compile(THEME, { base: here, onDependency: noop });
  return sizes(optimize(compiler.build(words), { file: "bench.css", minify: true }).code);
}

/** The floor CSS split by its `@case` markers: case name to CSS text. */
function floorCss(): Map<string, string> {
  const parts = fs.readFileSync(path.join(here, "floor/floor.css"), "utf8").split(/^\/\* @case (?<name>\S+) \*\/$/mu);
  return new Map(
    Array.from({ length: (parts.length - 1) / 2 }, (_, i) => [parts[i * 2 + 1] ?? "", parts[i * 2 + 2] ?? ""]),
  );
}

function minifyCss(text: string): Sizes {
  return sizes(optimize(text, { file: "floor.css", minify: true }).code);
}

const baseCss = await themeCss([]);
const floorParts = floorCss();
const rows: Record<string, unknown> = {};
// Each floor entry floor/<name>.ts has the name of its case and of its tools/bundle entry.
const names = fs
  .readdirSync(path.join(here, "floor"))
  .flatMap((file) => (file.endsWith(".ts") ? [path.basename(file, ".ts")] : []));
for (const name of names) {
  const { ownCode, ...poly } = await polymorphJs(name);
  const floor = sizes(await code(path.join(here, "floor", `${name}.ts`), REACT));
  rows[name] = {
    polymorph: { ...poly, css: diff(await themeCss(candidates(ownCode)), baseCss) },
    floor: { js: floor, css: minifyCss(floorParts.get(name) ?? "") },
  };
}

const helpers = await polymorphJs("helpers");
const provider = await polymorphJs("provider");
const reactCode = await code(path.join(here, "react-entry.ts"), [], [PRODUCTION]);
writeResult("size", {
  cases: rows,
  shared: {
    react: sizes(reactCode),
    tailwindMerge: helpers.tailwindMerge,
    helpers: helpers.own,
    provider: provider.own,
    providerRadix: provider.radix,
    css: baseCss,
    floorCss: minifyCss(floorParts.get("shared") ?? ""),
  },
});
