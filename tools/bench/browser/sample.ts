// The one sampler for every browser number: run `warmup` times and drop the results, then keep `samples` timings.
// `run` returns the milliseconds of its own timed part, so setup and clean-up stay out of the number.
export type Stats = {
  readonly samples: number;
  readonly medianMs: number;
  readonly p25Ms: number;
  readonly p75Ms: number;
  readonly minMs: number;
};

const QUARTER = 0.25;
const HALF = 0.5;
const THREE_QUARTERS = 0.75;

/** The `fraction` quantile of sorted values, interpolated between the two nearest ones. */
export function quantile(sorted: readonly number[], fraction: number): number {
  const at = (sorted.length - 1) * fraction;
  const low = Math.floor(at);
  const high = Math.ceil(at);
  return (sorted[low] ?? 0) + ((sorted[high] ?? 0) - (sorted[low] ?? 0)) * (at - low);
}

export async function sample(run: () => Promise<number> | number, warmup: number, samples: number): Promise<Stats> {
  for (let i = 0; i < warmup; i += 1) {
    await run();
  }
  const times: number[] = [];
  for (let i = 0; i < samples; i += 1) {
    times.push(await run());
  }
  times.sort((a, b) => a - b);
  return {
    samples,
    medianMs: quantile(times, HALF),
    p25Ms: quantile(times, QUARTER),
    p75Ms: quantile(times, THREE_QUARTERS),
    minMs: times[0] ?? 0,
  };
}
