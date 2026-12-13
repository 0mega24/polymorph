// Shared by the bench scripts: the quick switch and the JSON results folder.
import fs from "node:fs";
import path from "node:path";

/** BENCH_QUICK=1 runs every script with few samples, to prove the harness works. */
export const QUICK = process.env["BENCH_QUICK"] === "1";

export const resultsDir = path.join(import.meta.dirname, "results");

export function writeResult(name: string, data: unknown): void {
  fs.mkdirSync(path.join(resultsDir, "profiles"), { recursive: true });
  fs.writeFileSync(path.join(resultsDir, `${name}.json`), `${JSON.stringify(data, null, 2)}\n`);
}

/** The JSON that the metric scripts wrote; the caller names its shape. */
// eslint-disable-next-line typescript/no-unnecessary-type-parameters -- the caller names the shape
export function readResult<Result>(name: string): Result {
  // eslint-disable-next-line typescript/no-unsafe-type-assertion -- our own files
  return JSON.parse(fs.readFileSync(path.join(resultsDir, `${name}.json`), "utf8")) as Result;
}
