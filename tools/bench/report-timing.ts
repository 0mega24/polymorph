// Tables of the timed metrics (SSR, mount, update, memory): variants of one case side by side with the gaps.
import { gap, ms, spread, table } from "./markdown.ts";
import type { Timed } from "./markdown.ts";

export type Row = Timed & { name: string; variant: string; count?: number; commits?: number };
type Timing = "scriptMs" | "layoutMs";
export type BrowserRow = { name: string; variant: string; count?: number; commits?: number } & Record<Timing, Timed>;
export type Browser = {
  chromium: string;
  cases: string[];
  mount: BrowserRow[];
  update: BrowserRow[];
  hydrate: Timed;
  memory: Memory[];
};
export type Memory = { name: string; variant: string; heapBytesPerInstance: number; domNodesPerInstance: number };

const EMPTY: Row = { name: "", variant: "", medianMs: 0, p25Ms: 0, p75Ms: 0, samples: 0 };

type Pair = {
  poly?: Row | undefined;
  floor?: Row | undefined;
  html?: Row | undefined;
  static?: Row | undefined;
};

/** The rows of one timing (script only, or script + style + layout) in the shape of the SSR rows. */
export function flat(rows: BrowserRow[], key: Timing): Row[] {
  return rows.map(({ scriptMs, layoutMs, ...rest }) => ({ ...rest, ...(key === "scriptMs" ? scriptMs : layoutMs) }));
}

/** One line for each case (and count): the variants of the same case side by side. */
function pairs(rows: Row[]): [Row, Pair][] {
  const groups = Map.groupBy(rows, (row) => `${row.name}/${row.count ?? ""}`);
  return [...groups.values()].map((group) => {
    const get = (variant: string): Row | undefined => group.find((row) => row.variant === variant);
    return [
      group[0] ?? EMPTY,
      { poly: get("polymorph"), floor: get("floor"), html: get("html"), static: get("static") },
    ];
  });
}

const cell = (row: Row | undefined, show: (row: Row) => string | number): string | number => (row ? show(row) : "");
const median = (row: Row): string => ms(row.medianMs);
const gapOf = ({ poly, floor }: Pair): string => (poly && floor ? gap(poly.medianMs, floor.medianMs) : "");

export function ssrTable(rows: Row[]): string {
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

const gapStatic = ({ poly, static: plain }: Pair): string => (poly && plain ? gap(poly.medianMs, plain.medianMs) : "");

export function mountTable(rows: Row[]): string {
  const lines = pairs(rows).map(([first, pair]) => [
    first.name,
    first.count ?? "",
    cell(pair.poly, median),
    cell(pair.floor, median),
    gapOf(pair),
    cell(pair.html, median),
    cell(pair.static, median),
    gapStatic(pair),
    cell(pair.poly, spread),
    cell(pair.floor, spread),
  ]);
  return table(
    [
      "case",
      "instances",
      "poly ms",
      "floor ms",
      "poly/floor",
      "floor html ms",
      "static ms",
      "poly/static",
      "poly p25-p75",
      "floor p25-p75",
    ],
    lines,
  );
}

export function updateTable(rows: Row[]): string {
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

export function memoryTable(rows: Memory[]): string {
  const lines = [...new Set(rows.map((row) => row.name))].map((name) => {
    const poly = pick(rows, name, "polymorph");
    const floor = pick(rows, name, "floor");
    const plain = pick(rows, name, "static");
    return [
      name,
      poly.heapBytesPerInstance.toFixed(0),
      floor.heapBytesPerInstance.toFixed(0),
      gap(poly.heapBytesPerInstance, floor.heapBytesPerInstance),
      poly.domNodesPerInstance.toFixed(1),
      floor.domNodesPerInstance.toFixed(1),
      plain.heapBytesPerInstance.toFixed(0),
      gap(poly.heapBytesPerInstance, plain.heapBytesPerInstance),
    ];
  });
  return table(
    [
      "case",
      "poly heap B/instance",
      "floor heap B/instance",
      "poly/floor",
      "poly DOM nodes",
      "floor DOM nodes",
      "static heap B/instance",
      "poly/static",
    ],
    lines,
  );
}
