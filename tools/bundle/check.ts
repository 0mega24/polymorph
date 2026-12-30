// Builds each public entry point against the *built* package, the way an app bundler would, then:
//  - writes a treemap per entry to report/<entry>.html (open report/index.html),
//  - fails if a forbidden module leaks in (proves tree-shaking works),
//  - fails if the minified+gzipped size goes over budget.
// Run after `pnpm build`: pnpm --filter bundle check
import fs from "node:fs";
import path from "node:path";

import { bundle } from "./build.ts";
import type { Result } from "./build.ts";
import { RULES } from "./rules.ts";
import type { Rule } from "./rules.ts";

/** Upper bound on any single import's total size, shared merger included. */
const TOTAL_CAP = 28_000;

const reportDir = path.join(import.meta.dirname, "report");

function problems(result: Result, rule: Rule): string[] {
  const leaks = rule.forbid.flatMap((pattern) =>
    result.modules.filter((id) => pattern.test(id)).map((id) => `${result.name}: forbidden module ${id}`),
  );
  const overBudget =
    result.code > rule.budget ? [`${result.name}: own code ${result.code} B gzipped, budget ${rule.budget} B`] : [];
  const cap = rule.cap ?? TOTAL_CAP;
  const overCap = result.total > cap ? [`${result.name}: ${result.total} B gzipped in total, cap ${cap} B`] : [];
  return [...leaks, ...overBudget, ...overCap];
}

function writeIndex(results: readonly Result[]): void {
  const rows = results
    .map((result) => {
      const budget = RULES[result.name]?.budget ?? 0;
      return `<tr><td><a href="${result.name}.html">${result.name}</a></td><td>${result.code}</td><td>${budget}</td><td>${result.own}</td><td>${result.total}</td><td>${result.modules.length}</td></tr>`;
    })
    .join("\n");
  fs.writeFileSync(
    path.join(reportDir, "index.html"),
    `<!doctype html><meta charset="utf-8"><title>Polymorph bundle report</title>
<style>body{font:14px system-ui;margin:2rem}td,th{padding:.25rem 1rem;text-align:start}</style>
<h1>Polymorph bundle report</h1>
<p>Each row bundles one import from the built package (minified, gzipped, React external). "Own code" is
Polymorph without npm packages, and has the budget. "Adds" assumes the app already bundles tailwind-merge, as most
Tailwind apps do; "Total" includes it. Click an entry for its treemap.</p>
<table><tr><th>Entry</th><th>Own code (B)</th><th>Budget (B)</th><th>Adds (B)</th><th>Total (B)</th><th>Modules</th></tr>${rows}</table>`,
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
    `| ${result.name} | ${result.code} | ${RULES[result.name]?.budget ?? 0} | ${result.own} | ${result.total} | ${result.modules.length} |`,
);
const summary = [
  "| Entry | Own code (gzip B) | Budget | Adds | Total incl. tailwind-merge | Modules |",
  "| --- | --- | --- | --- | --- | --- |",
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
