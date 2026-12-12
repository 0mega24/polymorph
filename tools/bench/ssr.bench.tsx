// SSR metric: renderToString of each case (polymorph and floor) and of the Blocks page, written to results/ssr.json.
// The package comes in by its name, so this measures the built dist the way an app imports it. Vitest 5 has no
// `--outputJson` for bench; the test writes the common shape itself.
import { renderToString } from "react-dom/server";
import { test } from "vitest";

import { BlocksPage } from "./blocks.tsx";
import { quantile } from "./browser/sample.ts";
import { cases } from "./cases.tsx";
import { QUICK, writeResult } from "./common.ts";

const options = QUICK
  ? { retainSamples: true, time: 0, iterations: 5, warmupTime: 0, warmupIterations: 3 }
  : { retainSamples: true, time: 500, iterations: 30, warmupTime: 100, warmupIterations: 10 };

type Row = {
  name: string;
  variant: string;
  samples: number;
  medianMs: number;
  p25Ms: number;
  p75Ms: number;
  minMs: number;
};

test("ssr", async ({ bench }) => {
  const rows: Row[] = [];
  const parts = [
    ...cases.flatMap(({ name, Polymorph, Floor }) => [
      { name, variant: "polymorph", Part: Polymorph },
      { name, variant: "floor", Part: Floor },
    ]),
    { name: "blocks", variant: "polymorph", Part: BlocksPage },
  ];
  for (const { name, variant, Part } of parts) {
    const result = await bench(`${name}/${variant}`, () => renderToString(<Part />)).run(options);
    if (result.latency.samples === undefined) {
      throw new Error("the bench kept no samples");
    }
    const sorted = result.latency.samples.toSorted((a, b) => a - b);
    rows.push({
      name,
      variant,
      samples: sorted.length,
      medianMs: quantile(sorted, 0.5),
      p25Ms: quantile(sorted, 0.25),
      p75Ms: quantile(sorted, 0.75),
      minMs: sorted[0] ?? 0,
    });
  }
  writeResult("ssr", { rows });
}, 600_000);
