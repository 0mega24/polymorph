// Fails when a part got slower against its floor (the smallest hand-written version, timed in the same page, so the
// speed of the machine cancels out). A shared CI runner can be busy for one measurement, not for three: a part that is
// over its limit is measured again, and fails only when it is over every time. Run `pnpm --filter bench gate`.
import { execFileSync } from "node:child_process";
import path from "node:path";

import { readResult } from "./common.ts";

type Row = {
  readonly name: string;
  readonly variant: string;
  readonly count?: number;
  /** Script and layout together. */
  readonly layoutMs: { readonly minMs: number };
};

/** Times slower than the floor: 1.5 × the median of three CI runs on 2026-12-30. Lower a limit after a speed-up. */
const LIMITS: Readonly<Record<"mount" | "update", Readonly<Record<string, number>>>> = {
  mount: {
    button: 2.5,
    badge: 2.5,
    card: 2.5,
    item: 2.5,
    field: 2.5,
    checkbox: 7.5,
    switch: 5,
    tabs: 7.5,
    accordion: 7,
    dialog: 1,
    "dropdown-menu": 2.5,
  },
  update: { field: 2, checkbox: 5, switch: 2.5, tabs: 14, accordion: 5, dialog: 6, "dropdown-menu": 20 },
};
const INSTANCES = 100;

const ATTEMPTS = 3;

type Results = Readonly<Record<"mount" | "update", readonly Row[]>>;

function measure(): Results {
  execFileSync(process.execPath, [path.join(import.meta.dirname, "browser.ts")], { stdio: "inherit" });
  return readResult<Results>("browser");
}

/** The parts over their limit. */
function check(results: Results, action: "mount" | "update"): string[] {
  const rows = results[action].filter((row) => (row.count ?? INSTANCES) === INSTANCES);
  const time = (name: string, variant: string): number =>
    rows.find((row) => row.name === name && row.variant === variant)?.layoutMs.minMs ?? Number.NaN;
  return [...new Set(rows.map((row) => row.name))].flatMap((name) => {
    const own = time(name, "polymorph");
    const ratio = own / time(name, "floor");
    const limit = LIMITS[action][name] ?? 0;
    console.log(
      `${action.padEnd(7)}${name.padEnd(16)}${own.toFixed(2).padStart(8)} ms ${ratio.toFixed(1).padStart(6)}x  limit ${limit}x`,
    );
    return ratio <= limit ? [] : [`${action} ${name}`];
  });
}

let slow: string[] | null = null;
for (let attempt = 1; attempt <= ATTEMPTS && slow?.length !== 0; attempt += 1) {
  const results = measure();
  const over = [...check(results, "mount"), ...check(results, "update")];
  slow = slow === null ? over : slow.filter((part) => over.includes(part));
  console.log(`Over the limit in every measurement so far (${attempt}): ${slow.join(", ") || "none"}\n`);
}
if (slow === null || slow.length > 0) {
  process.exitCode = 1;
}
