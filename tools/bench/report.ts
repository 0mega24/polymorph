// Reads results/*.json and writes report/report.md: the machine, then one table per metric with polymorph, floor, the
// gap (polymorph / floor) and the spread (p25-p75). Every number in it comes from a run.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import react from "react/package.json" with { type: "json" };

import { readResult } from "./common.ts";
import { gap, ms, spread, table } from "./markdown.ts";
import { flat, memoryTable, mountTable, ssrTable, updateTable } from "./report-timing.ts";
import type { Browser, Row } from "./report-timing.ts";

type Sizes = { minBytes: number; gzipBytes: number; brotliBytes: number };
type Polymorph = { own: Sizes; radix: Sizes; total: Sizes; tailwindMerge: Sizes; css: Sizes };
type SizeJson = {
  cases: Record<string, { polymorph: Polymorph; floor: { js: Sizes; css: Sizes } }>;
  shared: Record<string, Sizes>;
};
type Profile = {
  name: string;
  totalMs: number;
  packagesMs: Record<string, number>;
  topFunctionsMs: Record<string, number>;
};

const SHOWN = 10;
const PERCENT = 100;

function git(...args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function header(chromium: string): string {
  const cpu =
    /model name\s*:\s*(?<model>.+)/u.exec(fs.readFileSync("/proc/cpuinfo", "utf8"))?.groups?.["model"] ?? "unknown";
  const [, pinned] = execFileSync("taskset", ["-cp", String(process.pid)], { encoding: "utf8" })
    .trim()
    .split(": ");
  return [
    `- CPU: ${cpu}`,
    `- allowed CPUs: ${pinned ?? "unknown"} (${os.availableParallelism()} threads)`,
    `- Node ${process.version}, Chromium ${chromium}, React ${react.version}`,
    `- git: ${git("rev-parse", "--short", "HEAD")}${git("status", "--porcelain").length > 0 ? " (dirty tree)" : ""}`,
    `- date: ${new Date().toISOString()}`,
  ].join("\n");
}

const SIZE_HEAD = [
  "case",
  "poly own",
  "poly radix",
  "poly total",
  "floor",
  "gap (own+radix)",
  "poly CSS",
  "floor CSS",
  "gap CSS",
];

function sizeTables(size: SizeJson): string {
  return (["gzipBytes", "brotliBytes", "minBytes"] as const)
    .map((key) => {
      const rows = Object.entries(size.cases).map(([name, { polymorph, floor }]) => [
        name,
        polymorph.own[key],
        polymorph.radix[key],
        polymorph.total[key],
        floor.js[key],
        gap(polymorph.own[key] + polymorph.radix[key], floor.js[key]),
        polymorph.css[key],
        floor.css[key],
        gap(polymorph.css[key], floor.css[key]),
      ]);
      return `### Size, ${key}\n\n${table(SIZE_HEAD, rows)}`;
    })
    .join("\n\n");
}

function sharedTable(size: SizeJson): string {
  const rows = Object.entries(size.shared).map(([name, row]) => [name, row.minBytes, row.gzipBytes, row.brotliBytes]);
  return table(["shared cost, counted once", "min", "gzip", "brotli"], rows);
}

function profileSection(kind: string, runs: Profile[]): string {
  return runs
    .map((run) => {
      const packages = Object.entries(run.packagesMs).slice(0, SHOWN);
      const top = Object.entries(run.topFunctionsMs).slice(0, SHOWN);
      return [
        `#### ${kind} ${run.name} (${run.totalMs.toFixed(0)} ms sampled)`,
        table(
          ["package", "self ms", "share %"],
          packages.map(([name, self]) => [name, self.toFixed(1), ((self / run.totalMs) * PERCENT).toFixed(1)]),
        ),
        table(
          ["top function (name, package, file:line)", "self ms"],
          top.map(([name, self]) => [name, self.toFixed(1)]),
        ),
      ].join("\n\n");
    })
    .join("\n\n");
}

const size = readResult<SizeJson>("size");
const ssr = readResult<{ rows: Row[] }>("ssr");
const browser = readResult<Browser>("browser");
const profile = readResult<{ ssr: Profile[]; mount: Profile[] }>("profile");
const { hydrate } = browser;

const sections = [
  "# Polymorph benchmark report",
  header(browser.chromium),
  "## Size (bytes)\n\nPolymorph columns come from tools/bundle entries with React external. `own` is polymorph with tailwind-merge and Radix external, `radix` is Radix alone, `total` adds tailwind-merge. Each includes the shared helpers (cn, variants, Slot), so the shared rows below are not additive. The gap compares own + radix with the floor (React and tailwind-merge are shared costs). CSS is what the case adds to the theme CSS; the floor CSS is its own rules.",
  sizeTables(size),
  `### Shared costs\n\n${sharedTable(size)}`,
  `## SSR (renderToString, ms)\n\n${ssrTable(ssr.rows)}`,
  "## Browser timings\n\nThe page has the CSS of theme.css (every case) and floor.css. `script` is render and commit (for update: the action up to one microtask); `layout` adds the forced style and layout of the whole page. `static` is the DOM of polymorph as plain elements (no cn, variants, Radix, context); `floor html` is the floor markup set as innerHTML.",
  `### Mount, script (ms)\n\n${mountTable(flat(browser.mount, "scriptMs"))}`,
  `### Mount, script + style + layout (ms)\n\n${mountTable(flat(browser.mount, "layoutMs"))}`,
  `### Update, script (ms)\n\n${updateTable(flat(browser.update, "scriptMs"))}`,
  `### Update, script + style + layout (ms)\n\n${updateTable(flat(browser.update, "layoutMs"))}`,
  `## Hydrate the Blocks page (ms, to the first commit)\n\n${table(["median", "p25-p75", "samples"], [[ms(hydrate.medianMs), spread(hydrate), hydrate.samples]])}`,
  `## Memory for 1000 kept instances\n\n${memoryTable(browser.memory)}`,
  `## CPU profiles (self time)\n\n${profileSection("SSR", profile.ssr)}\n\n${profileSection("Mount", profile.mount)}`,
];

const out = path.join(import.meta.dirname, "report");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "report.md"), `${sections.join("\n\n")}\n`);
