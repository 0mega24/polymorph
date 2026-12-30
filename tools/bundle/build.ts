// One bundle of one entry, the way an app bundler would build it. check.ts runs it for each rule.
import path from "node:path";
import zlib from "node:zlib";

import { visualizer } from "rollup-plugin-visualizer";
import { build } from "vite";
import type { PluginOption, Rolldown } from "vite";

export type Result = {
  readonly name: string;
  /** Everything this import pulls in, including shared tailwind-merge. */
  readonly total: number;
  /** What Polymorph adds to an app that already bundles tailwind-merge (most Tailwind apps do). */
  readonly own: number;
  /** Polymorph's own code only, every npm package external: the number the budget limits. */
  readonly code: number;
  readonly modules: readonly string[];
};

export const SHARED = /^tailwind-merge(?:$|\/)/u;
export const REACT = [/^react(?:$|\/)/u, /^react-dom(?:$|\/)/u];

// Any bare import but Polymorph itself. A new Radix release must not fail a budget; the total cap still limits it.
const PACKAGES = [/^(?!@omega24\/)[@a-z]/u];

const here = import.meta.dirname;

type Built = { readonly gzip: number; readonly modules: readonly string[] };

/** The output chunks of one entry file, bundled as an app bundler would. tools/bench measures sizes from them too. */
export async function bundleChunks(
  entry: string,
  external: readonly RegExp[],
  plugins: PluginOption[] = [],
): Promise<Rolldown.OutputChunk[]> {
  const output = await build({
    configFile: false,
    logLevel: "silent",
    root: here,
    plugins,
    build: {
      write: false,
      minify: true,
      lib: { entry, formats: ["es"], fileName: "entry" },
      rolldownOptions: { external: [...external] },
    },
  });
  return (Array.isArray(output) ? output : [output]).flatMap((result) =>
    "output" in result ? result.output.filter((item) => item.type === "chunk") : [],
  );
}

async function bundleOnce(name: string, external: readonly RegExp[], reportDir?: string): Promise<Built> {
  const plugins =
    reportDir === undefined
      ? []
      : [visualizer({ filename: path.join(reportDir, `${name}.html`), template: "treemap", gzipSize: true })];
  const chunks = await bundleChunks(path.join(here, "entries", `${name}.ts`), external, plugins);
  return {
    gzip: zlib.gzipSync(chunks.map((chunk) => chunk.code).join("\n")).length,
    modules: chunks.flatMap((chunk) => Object.keys(chunk.modules)),
  };
}

/** Bundles `entries/<name>.ts` with tailwind-merge (writes the treemap), without it, and without any npm package. */
export async function bundle(name: string, reportDir: string): Promise<Result> {
  const full = await bundleOnce(name, REACT, reportDir);
  const own = await bundleOnce(name, [...REACT, SHARED]);
  const code = await bundleOnce(name, PACKAGES);
  return { name, total: full.gzip, own: own.gzip, code: code.gzip, modules: full.modules };
}
