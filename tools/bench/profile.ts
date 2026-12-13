// CPU profiles, so a slow number can be traced to a package: SSR in Node (V8 profiler through node:inspector) and mount
// in Chromium (CDP profiler), both on unminified builds. Writes results/profiles/*.cpuprofile and results/profile.json
// (self time per package and the top 20 functions).
import fs from "node:fs";
import inspector from "node:inspector/promises";
import path from "node:path";

import { build } from "vite";

import { QUICK, resultsDir, writeResult } from "./common.ts";
import { openPage } from "./host.ts";

type CpuProfile = {
  nodes: { id: number; callFrame: { functionName: string; url: string; lineNumber: number } }[];
  samples?: number[] | undefined;
  timeDeltas?: number[] | undefined;
};

const here = import.meta.dirname;
const CASES = ["item", "tabs"];
const MS = QUICK ? 200 : 2000;
const TOP = 20;
const MICRO = 1000;
const INTERVAL_US = 100;
const INSPECTOR = "node:inspector";

// The group of a script URL: polymorph keeps its dist file (without the build hash), the packages it uses are one group each.
const PACKAGES: readonly (readonly [RegExp, string])[] = [
  [/\.pnpm\/(?:react-dom|scheduler)@/u, "react-dom"],
  [/\.pnpm\/react@/u, "react"],
  [/\.pnpm\/tailwind-merge@/u, "tailwind-merge"],
  [/\.pnpm\/(?:radix-ui|@radix-ui[_+])/u, "radix-ui"],
  [/\/tools\/bench\//u, "bench fixtures"],
];
const OWN = /packages\/polymorph\/dist\/(?<file>.+?)(?:-[\w-]{8})?\.js$/u;

function packageOf(url: string): string {
  const file = OWN.exec(url)?.groups?.["file"];
  return file === undefined
    ? (PACKAGES.find(([pattern]) => pattern.test(url))?.[1] ?? "other")
    : `@omega24/polymorph/${file}`;
}

const byTime = (a: [string, number], b: [string, number]): number => b[1] - a[1];

function add(totals: Map<string, number>, key: string, ms: number): void {
  totals.set(key, (totals.get(key) ?? 0) + ms);
}

type Frame = CpuProfile["nodes"][number]["callFrame"];

function label(frame: Frame, pkg: string): string {
  return `${frame.functionName || "(anonymous)"} ${pkg} ${path.basename(frame.url)}:${frame.lineNumber}`;
}

function summarize(profile: CpuProfile): Record<string, unknown> {
  const frames = new Map(profile.nodes.map((node) => [node.id, node.callFrame]));
  const functions = new Map<string, number>();
  const packages = new Map<string, number>();
  // The inspector call that stops the profile serializes it while still sampled: not the code under test.
  const samples = (profile.samples ?? []).entries().filter(([, id]) => frames.get(id)?.url !== INSPECTOR);
  for (const [index, id] of samples) {
    const frame = frames.get(id);
    const pkg = packageOf(frame?.url ?? "");
    const ms = (profile.timeDeltas?.[index] ?? 0) / MICRO;
    add(functions, frame === undefined ? "(unknown)" : label(frame, pkg), ms);
    add(packages, pkg, ms);
  }
  return {
    totalMs: [...packages.values()].reduce((sum, ms) => sum + ms, 0),
    packagesMs: Object.fromEntries(packages.entries().toArray().toSorted(byTime)),
    topFunctionsMs: Object.fromEntries(functions.entries().toArray().toSorted(byTime).slice(0, TOP)),
  };
}

function save(name: string, profile: CpuProfile): Record<string, unknown> {
  fs.writeFileSync(path.join(resultsDir, "profiles", `${name}.cpuprofile`), JSON.stringify(profile));
  return { name, ...summarize(profile) };
}

type RenderLoop = (name: string, ms: number) => void;

async function loadRenderLoop(): Promise<RenderLoop> {
  const outDir = path.join(here, "dist-profile-ssr");
  await build({
    configFile: false,
    logLevel: "silent",
    root: here,
    // A linked workspace package is bundled by default; leave it a real import so its dist files show in the profile.
    ssr: { external: ["@omega24/polymorph"] },
    build: { ssr: path.join(here, "profile-ssr.tsx"), outDir, emptyOutDir: true, minify: false },
  });
  // React picks its production build when it loads, so this comes before the import.
  process.env["NODE_ENV"] = "production";
  // eslint-disable-next-line typescript/no-unsafe-type-assertion -- the file was built from profile-ssr.tsx above
  return ((await import(path.join(outDir, "profile-ssr.js"))) as { renderLoop: RenderLoop }).renderLoop;
}

async function profileSsr(): Promise<unknown[]> {
  const renderLoop = await loadRenderLoop();
  const session = new inspector.Session();
  session.connect();
  await session.post("Profiler.enable");
  await session.post("Profiler.setSamplingInterval", { interval: INTERVAL_US });
  const runs = [];
  for (const name of [...CASES, "blocks"]) {
    await session.post("Profiler.start");
    renderLoop(name, MS);
    const { profile } = await session.post("Profiler.stop");
    runs.push(save(`ssr-${name}`, profile));
  }
  session.disconnect();
  return runs;
}

async function profileMount(): Promise<unknown[]> {
  const host = await openPage(false);
  await host.cdp.send("Profiler.enable");
  await host.cdp.send("Profiler.setSamplingInterval", { interval: INTERVAL_US });
  const runs = [];
  for (const name of CASES) {
    await host.cdp.send("Profiler.start");
    await host.page.evaluate((item) => {
      globalThis.bench.profileMounts(item);
    }, name);
    const { profile } = await host.cdp.send("Profiler.stop");
    runs.push(save(`mount-${name}`, profile));
  }
  await host.close();
  return runs;
}

writeResult("profile", { ssr: await profileSsr(), mount: await profileMount() });
