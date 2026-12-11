// Prints where CI and e2e time goes, so a speed-up starts from numbers.
//   node tools/ci/times.ts gh [workflow] [runs]   per-job and per-step times of recent PR runs (needs gh)
//   node tools/ci/times.ts e2e <report.json>...   per-spec, per-project and slowest tests of Playwright JSON reports
//   node tools/ci/times.ts weights <n> <report.json>...  PWTEST_SHARD_WEIGHTS that give n shards equal test time
import { execFileSync } from "node:child_process";
import fs from "node:fs";

type Timed = { readonly name: string; readonly seconds: number };
type Row = Record<string, unknown>;

const isRecord = (value: unknown): value is Row => typeof value === "object" && value !== null && !Array.isArray(value);
const records = (value: unknown): Row[] => (Array.isArray(value) ? value.filter((item) => isRecord(item)) : []);
const text = (value: unknown): string => (typeof value === "string" ? value : "");
const num = (value: unknown): number => (typeof value === "number" ? value : 0);
const between = (start: unknown, end: unknown): number => (Date.parse(text(end)) - Date.parse(text(start))) / 1000;
const sumOf = (rows: readonly Timed[]): number => rows.reduce((sum, row) => sum + row.seconds, 0);
const cell = (value: number): string => value.toFixed(1).padStart(7);

function quantile(values: readonly number[], fraction: number): number {
  const sorted = values.toSorted((left, right) => left - right);
  return sorted[Math.min(sorted.length - 1, Math.floor(fraction * sorted.length))] ?? 0;
}

/** One line per name: count, median, p90 and max of its samples, slowest median first. */
function printStats(title: string, samples: readonly Timed[]): void {
  console.log(`\n${title}\n    n     p50     p90     max  name`);
  const rows = [...Map.groupBy(samples, (sample) => sample.name)].map(([name, group]) => {
    const seconds = group.map((sample) => sample.seconds);
    return {
      name,
      count: seconds.length,
      p50: quantile(seconds, 0.5),
      p90: quantile(seconds, 0.9),
      max: Math.max(...seconds),
    };
  });
  for (const row of rows.toSorted((left, right) => right.p50 - left.p50)) {
    console.log(`${String(row.count).padStart(5)} ${cell(row.p50)} ${cell(row.p90)} ${cell(row.max)}  ${row.name}`);
  }
}

const gh = (args: readonly string[]): unknown => JSON.parse(execFileSync("gh", args, { encoding: "utf8" }));

/** Queue time, run time and step times of the jobs of one run that did not skip. */
function jobTimes(run: Row): { jobs: Timed[]; steps: Timed[] } {
  const view = gh(["run", "view", String(num(run["databaseId"])), "--json", "jobs"]);
  const ran = records(isRecord(view) ? view["jobs"] : []).filter((job) => job["conclusion"] !== "skipped");
  return {
    jobs: ran.flatMap((job) => [
      { name: `${text(job["name"])} (queue)`, seconds: between(run["createdAt"], job["startedAt"]) },
      { name: text(job["name"]), seconds: between(job["startedAt"], job["completedAt"]) },
    ]),
    steps: ran.flatMap((job) =>
      records(job["steps"]).map((step) => ({
        name: `${text(job["name"])} > ${text(step["name"])}`,
        seconds: between(step["startedAt"], step["completedAt"]),
      })),
    ),
  };
}

function ghTimes(workflow: string, limit: string): void {
  const fields = "databaseId,createdAt,updatedAt,conclusion";
  const runs = records(
    gh(["run", "list", "--workflow", workflow, "--event", "pull_request", "-L", limit, "--json", fields]),
  ).filter((run) => run["conclusion"] === "success");
  const perRun = runs.map((run) => jobTimes(run));
  const walls = runs.map((run) => ({
    name: "PR run, created to done",
    seconds: between(run["createdAt"], run["updatedAt"]),
  }));
  printStats(`${workflow}: ${runs.length} successful PR runs`, walls);
  printStats(
    "Jobs",
    perRun.flatMap((run) => run.jobs),
  );
  printStats(
    "Steps (1 s and more)",
    perRun.flatMap((run) => run.steps).filter((step) => step.seconds >= 1),
  );
}

type Result = Timed & { readonly file: string; readonly project: string };

/** Flattens the nested suites of a Playwright JSON report into one result per test run. */
function results(suite: Row, file: string): Result[] {
  const here = text(suite["file"]) || file;
  const own = records(suite["specs"]).flatMap((spec) =>
    records(spec["tests"]).flatMap((test) =>
      records(test["results"]).map((result) => ({
        file: here,
        project: text(test["projectName"]),
        name: text(spec["title"]),
        seconds: num(result["duration"]) / 1000,
      })),
    ),
  );
  return [...own, ...records(suite["suites"]).flatMap((child) => results(child, here))];
}

function printTotals(title: string, all: readonly Result[], key: "file" | "project"): void {
  console.log(`\n${title} totals (s)`);
  const groups = [...Map.groupBy(all, (row) => row[key])].toSorted((left, right) => sumOf(right[1]) - sumOf(left[1]));
  for (const [name, rows] of groups) {
    console.log(`${sumOf(rows).toFixed(0).padStart(7)}  ${name} (${rows.length} tests)`);
  }
}

const readReport = (path: string): Row => {
  const report: unknown = JSON.parse(fs.readFileSync(path, "utf8"));
  return isRecord(report) ? report : {};
};
const reportResults = (reports: readonly Row[]): Result[] =>
  reports.flatMap((report) => records(report["suites"]).flatMap((suite) => results(suite, "")));

function e2eTimes(paths: readonly string[]): void {
  const reports = paths.map((path) => readReport(path));
  const all = reportResults(reports);
  const walls = reports.map((report) => (isRecord(report["stats"]) ? num(report["stats"]["duration"]) / 1000 : 0));
  console.log(
    `${all.length} test runs, ${sumOf(all).toFixed(0)} s of test time, ${walls.map((wall) => wall.toFixed(0)).join(" + ")} s wall`,
  );
  printTotals("Spec", all, "file");
  printTotals("Project", all, "project");
  console.log("\nSlowest tests (s)");
  for (const row of all.toSorted((left, right) => right.seconds - left.seconds).slice(0, 15)) {
    console.log(`${cell(row.seconds)}  ${row.project} > ${row.name}`);
  }
}

/**
 * Playwright cuts `--shard` by test count, in project order (config order, then file and test order). These weights
 * are the test counts that give each shard the same recorded time. Only for fully parallel runs with no skips.
 */
function shardWeights(shards: number, paths: readonly string[]): void {
  const reports = paths.map((path) => readReport(path));
  const order = records(isRecord(reports[0]?.["config"]) ? reports[0]["config"]["projects"] : []).map((project) =>
    text(project["name"]),
  );
  const byProject = Map.groupBy(reportResults(reports), (row) => row.project);
  const sequence = order.flatMap((project) => byProject.get(project) ?? []);
  const total = sumOf(sequence);
  const counts = Array.from({ length: shards }, () => 0);
  let elapsed = 0;
  for (const row of sequence) {
    const shard = Math.min(shards - 1, Math.floor((elapsed / total) * shards));
    counts[shard] = (counts[shard] ?? 0) + 1;
    elapsed += row.seconds;
  }
  console.log(`PWTEST_SHARD_WEIGHTS=${counts.join(":")}  (${sequence.length} tests, ${total.toFixed(0)} s)`);
}

const [mode = "", first, ...rest] = process.argv.slice(2);
if (mode === "gh") {
  ghTimes(first ?? "ci.yml", rest[0] ?? "30");
} else if (mode === "e2e" && first !== undefined) {
  e2eTimes([first, ...rest]);
} else if (mode === "weights" && first !== undefined && rest.length > 0) {
  shardWeights(Number(first), rest);
} else {
  console.error(
    "usage: node tools/ci/times.ts gh [workflow] [runs] | e2e <report.json>... | weights <n> <report.json>...",
  );
  process.exitCode = 2;
}
