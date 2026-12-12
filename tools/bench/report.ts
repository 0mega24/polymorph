// Reads results/*.json and writes report/report.md: the machine, then one table per metric with polymorph, floor, the
// gap (polymorph / floor) and the spread (p25-p75). Every number in it comes from a run.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import react from "react/package.json" with { type: "json" };

import { readResult } from "./common.ts";
import { gap, ms, spread, table } from "./markdown.ts";
import type { Timed } from "./markdown.ts";

type Sizes = { minBytes: number; gzipBytes: number; brotliBytes: number };
type Polymorph = { own: Sizes; radix: Sizes; total: Sizes; tailwindMerge: Sizes; css: Sizes };
type SizeJson = {
  cases: Record<string, { polymorph: Polymorph; floor: { js: Sizes; css: Sizes } }>;
  shared: Record<string, Sizes>;
};
type Row = Timed & { name: string; variant: string; count?: number; commits?: number };
type Browser = { chromium: string; cases: string[]; mount: Row[]; update: Row[]; hydrate: Timed; memory: Memory[] };
type Memory = { name: string; variant: string; heapBytesPerInstance: number; domNodesPerInstance: number };
type Profile = {
  name: string;
  totalMs: number;
  packagesMs: Record<string, number>;
  topFunctionsMs: Record<string, number>;
};

const EMPTY: Row = { name: "", variant: "", medianMs: 0, p25Ms: 0, p75Ms: 0, samples: 0 };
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

type Pair = { poly?: Row | undefined; floor?: Row | undefined; html?: Row | undefined };

/** One line for each case (and count): the variants of the same case side by side. */
function pairs(rows: Row[]): [Row, Pair][] {
  const groups = Map.groupBy(rows, (row) => `${row.name}/${row.count ?? ""}`);
  return [...groups.values()].map((group) => {
    const get = (variant: string): Row | undefined => group.find((row) => row.variant === variant);
    return [group[0] ?? EMPTY, { poly: get("polymorph"), floor: get("floor"), html: get("html") }];
  });
}

const cell = (row: Row | undefined, show: (row: Row) => string | number): string | number => (row ? show(row) : "");
const median = (row: Row): string => ms(row.medianMs);
const gapOf = ({ poly, floor }: Pair): string => (poly && floor ? gap(poly.medianMs, floor.medianMs) : "");

function ssrTable(rows: Row[]): string {
  const lines = pairs(rows).map(([first, pair]) => [
    first.name,
    cell(pair.poly, median),
    cell(pair.floor, median),
    gapOf(pair),
    cell(pair.poly, spread),
    cell(pair.floor, spread),
  ]);
  return table(["case", "poly ms", "floor ms", "gap", "poly p25-p75", "floor p25-p75"], lines);
}

function mountTable(rows: Row[]): string {
  const lines = pairs(rows).map(([first, pair]) => [
    first.name,
    first.count ?? "",
    cell(pair.poly, median),
    cell(pair.floor, median),
    gapOf(pair),
    cell(pair.html, median),
    cell(pair.poly, spread),
    cell(pair.floor, spread),
  ]);
  return table(
    ["case", "instances", "poly ms", "floor ms", "gap", "floor html ms", "poly p25-p75", "floor p25-p75"],
    lines,
  );
}

function updateTable(rows: Row[]): string {
  const lines = pairs(rows).map(([first, pair]) => [
    first.name,
    cell(pair.poly, median),
    cell(pair.floor, median),
    gapOf(pair),
    cell(pair.poly, spread),
    cell(pair.floor, spread),
    cell(pair.poly, (row) => row.commits ?? ""),
    cell(pair.floor, (row) => row.commits ?? ""),
  ]);
  return table(
    ["case", "poly ms", "floor ms", "gap", "poly p25-p75", "floor p25-p75", "poly commits", "floor commits"],
    lines,
  );
}

function pick(rows: Memory[], name: string, variant: string): Memory {
  const found = rows.find((row) => row.name === name && row.variant === variant);
  if (found === undefined) {
    throw new Error(`no memory row ${name}/${variant}`);
  }
  return found;
}

function memoryTable(rows: Memory[]): string {
  const lines = [...new Set(rows.map((row) => row.name))].map((name) => {
    const poly = pick(rows, name, "polymorph");
    const floor = pick(rows, name, "floor");
    return [
      name,
      poly.heapBytesPerInstance.toFixed(0),
      floor.heapBytesPerInstance.toFixed(0),
      gap(poly.heapBytesPerInstance, floor.heapBytesPerInstance),
      poly.domNodesPerInstance.toFixed(1),
      floor.domNodesPerInstance.toFixed(1),
    ];
  });
  return table(
    ["case", "poly heap B/instance", "floor heap B/instance", "gap", "poly DOM nodes", "floor DOM nodes"],
    lines,
  );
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
  `## Mount in Chromium (ms)\n\n${mountTable(browser.mount)}`,
  `## Update: the typical user action (ms)\n\n${updateTable(browser.update)}`,
  `## Hydrate the Blocks page (ms, to the first commit)\n\n${table(["median", "p25-p75", "samples"], [[ms(hydrate.medianMs), spread(hydrate), hydrate.samples]])}`,
  `## Memory for 1000 kept instances\n\n${memoryTable(browser.memory)}`,
  `## CPU profiles (self time)\n\n${profileSection("SSR", profile.ssr)}\n\n${profileSection("Mount", profile.mount)}`,
];

const out = path.join(import.meta.dirname, "report");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "report.md"), `${sections.join("\n\n")}\n`);
