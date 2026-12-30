// Fails when a part got slower against its floor (the smallest hand-written version, timed in the same page, so the
// speed of the machine cancels out). Reads results/browser.json: run `pnpm --filter bench gate`.
import { readResult } from "./common.ts";

type Row = {
  readonly name: string;
  readonly variant: string;
  readonly count?: number;
  /** Script and layout together. */
  readonly layoutMs: { readonly minMs: number };
};

/** Times slower than the floor: 1.5 × what was measured on 2026-12-30. Lower a limit after a speed-up. */
const LIMITS: Readonly<Record<"mount" | "update", Readonly<Record<string, number>>>> = {
  mount: {
    button: 2.5,
    badge: 2.5,
    card: 2.5,
    item: 3,
    field: 2.5,
    checkbox: 9.5,
    switch: 5.5,
    tabs: 8.5,
    accordion: 6.5,
    dialog: 1.5,
    "dropdown-menu": 1.5,
  },
  update: { field: 1.5, checkbox: 4.5, switch: 2.5, tabs: 8.5, accordion: 5, dialog: 7, "dropdown-menu": 16 },
};
const INSTANCES = 100;

const results = readResult<Record<"mount" | "update", readonly Row[]>>("browser");

function check(action: "mount" | "update"): string[] {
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
    return ratio <= limit ? [] : [`${action} ${name}: ${ratio.toFixed(1)}x its floor, limit ${limit}x`];
  });
}

const slow = [...check("mount"), ...check("update")];
if (slow.length > 0) {
  console.error(`\nSlower than the limit:\n${slow.join("\n")}`);
  process.exitCode = 1;
}
