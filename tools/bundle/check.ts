// Builds each public entry point against the *built* package, the way an app bundler would, then:
//  - writes a treemap per entry to report/<entry>.html (open report/index.html),
//  - fails if a forbidden module leaks in (proves tree-shaking works),
//  - fails if the minified+gzipped size goes over budget.
// Run after `pnpm build`: pnpm --filter bundle check
import fs from "node:fs";
import path from "node:path";

import { bundle } from "./build.ts";
import type { Result } from "./build.ts";

type Rule = {
  /** Max minified + gzipped bytes Polymorph adds, with tailwind-merge counted as already in the app. */
  readonly budget: number;
  /** Module paths that must not appear in this entry's bundle. */
  readonly forbid: readonly RegExp[];
  /** Overrides TOTAL_CAP: for the full barrel, and for entries whose Radix primitive alone exceeds it (Popover, DropdownMenu, …). */
  readonly cap?: number;
};

const PRESET_ENGINE = /polymorph\/dist\/preset\/(?:palette|color|css)\.js$/u;
const ANY_PRESET = /polymorph\/dist\/preset\//u;
const ADAPTERS = /polymorph\/dist\/icons\/adapters\//u;
const CLI = /polymorph\/dist\/cli\//u;
const ICON_LIBRARIES = /node_modules\/(?:lucide-react|@tabler|@phosphor-icons|@heroicons|@hugeicons|@remixicon)\//u;
// Radix is one umbrella package; only these small utilities may come along with Button/Provider.
const RADIX_EXCEPT_SLOT = /@radix-ui\/react-(?!slot|compose-refs|direction|primitive)/u;
const RADIX = /@radix-ui\//u;
const TAILWIND_VARIANTS = /tailwind-variants/u;
const PROVIDER = /polymorph\/dist\/provider\//u;
// The defaults and icon contexts: server-safe parts read app-wide defaults and icons without them.
const CONTEXTS = /polymorph\/dist\/(?:provider\/defaults|icons\/context(?:-glyph)?)\.js$/u;
// The name-to-glyph map behind <Icon name>: components import one module per built-in glyph instead.
const ICON_MAP = /polymorph\/dist\/icons\/icon\.js$/u;

const RULES: Readonly<Record<string, Rule>> = {
  "app-shell": { budget: 2600, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  button: { budget: 2180, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  icon: { budget: 1630, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  provider: { budget: 540, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX_EXCEPT_SLOT] },
  // Preset b: the type and shape tables (variables and per-shape rules) add about 2.1 KB.
  "theme-scope": { budget: 9940, forbid: [ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  // Precomputed preset CSS: none of the preset engine.
  "static-theme-scope": { budget: 380, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  "preset-decode": { budget: 2000, forbid: [PRESET_ENGINE, ADAPTERS, CLI, RADIX, TAILWIND_VARIANTS, /react/u] },
  "lucide-adapter": { budget: 4000, forbid: [ANY_PRESET, CLI, RADIX, TAILWIND_VARIANTS] },
  label: { budget: 620, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  input: { budget: 840, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "otp-input": { budget: 1210, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  textarea: { budget: 810, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "native-select": { budget: 1760, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, CONTEXTS] },
  field: { budget: 2090, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "field-props": {
    budget: 320,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  "input-group": { budget: 3470, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "file-drop": { budget: 1240, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "number-input": { budget: 4130, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "password-input": { budget: 4180, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  checkbox: { budget: 7730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "radio-group": { budget: 14_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  switch: { budget: 7100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  slider: { budget: 13_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "copy-button": {
    budget: 2940,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX],
  },
  toggle: { budget: 4840, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "toggle-group": { budget: 11_590, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "button-group": { budget: 4200, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Server-safe layout primitives: no provider context, no Radix (own Slot), no variant runtime (static class maps).
  layout: {
    budget: 2870,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER, TAILWIND_VARIANTS],
  },
  "description-list": {
    budget: 640,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  "aspect-ratio": {
    budget: 640,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  separator: {
    budget: 650,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  skeleton: { budget: 540, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  kbd: { budget: 740, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  badge: { budget: 2220, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  tag: { budget: 1750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, ICON_MAP] },
  "tags-input": { budget: 3360, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  spinner: {
    budget: 880,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, ICON_MAP, CONTEXTS],
  },
  dialog: { budget: 17_920, cap: 38_400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "alert-dialog": { budget: 18_400, cap: 38_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  sheet: { budget: 17_900, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "drag-handle": { budget: 4900, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  popover: { budget: 28_260, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  tooltip: { budget: 24_490, cap: 45_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "context-menu": { budget: 34_820, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "dropdown-menu": { budget: 35_770, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  toaster: { budget: 11_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  card: { budget: 1130, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  item: { budget: 2730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "ordered-list": { budget: 3470, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  tree: { budget: 2280, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  splitter: { budget: 1900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  avatar: { budget: 4700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  alert: { budget: 1330, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  empty: { budget: 1420, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "password-strength": { budget: 760, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  progress: { budget: 900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "relative-time": {
    budget: 860,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  // Sticky header (P34); named scroll region (P30).
  table: { budget: 1260, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  "table-sort": {
    budget: 1960,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS],
  },
  // Checkbox renders ContextGlyph since P25 (+38 B).
  "table-select": { budget: 7830, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  tabs: { budget: 12_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Heading uses a variant recipe, like Button.
  heading: { budget: 1910, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  container: { budget: 700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // asChild (P27) bundles Slot.
  "dated-list": { budget: 1780, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  pane: { budget: 740, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "heatmap-calendar": { budget: 940, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  calendar: { budget: 4260, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  "date-picker": { budget: 32_800, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "date-range-picker": { budget: 32_840, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "month-view": { budget: 3800, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "status-bar": { budget: 1730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  eyebrow: { budget: 1430, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  section: { budget: 1400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  prose: { budget: 920, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "code-block": { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  stat: { budget: 860, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  sparkline: { budget: 940, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "tile-grid": { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, TAILWIND_VARIANTS] },
  rating: { budget: 1020, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  price: { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  breadcrumb: { budget: 2200, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  pagination: { budget: 3500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-footer": { budget: 610, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "site-header": { budget: 3100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-header-sheet": { budget: 19_190, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // Accordion and Collapsible share Radix's collapsible primitive, so they are measured together.
  accordion: { budget: 11_480, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // cn, variants and Slot: the public helpers to write your own part.
  helpers: { budget: 1640, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // The full barrel grows with every component, so it has its own total cap instead of TOTAL_CAP.
  // SaaS wave (polymorph-0023): budget at the cap while seven groups add parts in parallel; tightened to the
  // measured size + 3% after the wave.
  everything: { budget: 150_000, cap: 150_000, forbid: [CLI, ICON_LIBRARIES] },
};

/** Upper bound on any single import's total size, shared merger included. */
const TOTAL_CAP = 28_000;

const reportDir = path.join(import.meta.dirname, "report");

function problems(result: Result, rule: Rule): string[] {
  const leaks = rule.forbid.flatMap((pattern) =>
    result.modules.filter((id) => pattern.test(id)).map((id) => `${result.name}: forbidden module ${id}`),
  );
  const overBudget =
    result.own > rule.budget ? [`${result.name}: adds ${result.own} B gzipped, budget ${rule.budget} B`] : [];
  const cap = rule.cap ?? TOTAL_CAP;
  const overCap = result.total > cap ? [`${result.name}: ${result.total} B gzipped in total, cap ${cap} B`] : [];
  return [...leaks, ...overBudget, ...overCap];
}

function writeIndex(results: readonly Result[]): void {
  const rows = results
    .map((result) => {
      const budget = RULES[result.name]?.budget ?? 0;
      return `<tr><td><a href="${result.name}.html">${result.name}</a></td><td>${result.own}</td><td>${budget}</td><td>${result.total}</td><td>${result.modules.length}</td></tr>`;
    })
    .join("\n");
  fs.writeFileSync(
    path.join(reportDir, "index.html"),
    `<!doctype html><meta charset="utf-8"><title>Polymorph bundle report</title>
<style>body{font:14px system-ui;margin:2rem}td,th{padding:.25rem 1rem;text-align:start}</style>
<h1>Polymorph bundle report</h1>
<p>Each row bundles one import from the built package (minified, gzipped, React external). "Adds" assumes the app already
bundles tailwind-merge, as most Tailwind apps do; "Total" includes it. Click an entry for its treemap.</p>
<table><tr><th>Entry</th><th>Adds (B)</th><th>Budget (B)</th><th>Total (B)</th><th>Modules</th></tr>${rows}</table>`,
  );
}

const results: Result[] = [];
for (const name of Object.keys(RULES)) {
  // Sequential on purpose: the visualizer and Vite share process state per build.
  // oxlint-disable-next-line no-await-in-loop -- see above
  results.push(await bundle(name, reportDir));
}
writeIndex(results);
// Read by inventory.ts for the component index.
const sizes = Object.fromEntries(results.map((result) => [result.name, result.own]));
fs.writeFileSync(path.join(reportDir, "sizes.json"), JSON.stringify(sizes));

const table = results.map(
  (result) =>
    `| ${result.name} | ${result.own} | ${RULES[result.name]?.budget ?? 0} | ${result.total} | ${result.modules.length} |`,
);
const summary = [
  "| Entry | Adds (gzip B) | Budget | Total incl. tailwind-merge | Modules |",
  "| --- | --- | --- | --- | --- |",
  ...table,
].join("\n");
// Read by tools/ci/readme.ts.
fs.writeFileSync(path.join(reportDir, "summary.md"), summary);
console.log(summary);
const stepSummary = process.env["GITHUB_STEP_SUMMARY"];
if (stepSummary !== undefined) {
  fs.appendFileSync(stepSummary, `## Bundle sizes\n\n${summary}\n`);
}

const failures = results.flatMap((result) => {
  const rule = RULES[result.name];
  return rule ? problems(result, rule) : [];
});
for (const failure of failures) {
  console.error(failure);
}
console.log(`Report: ${path.join(reportDir, "index.html")}`);
if (failures.length > 0) {
  process.exitCode = 1;
}
