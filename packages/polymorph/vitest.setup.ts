// Property tests (*.property.test.*): the PR lane uses a fixed seed and a small run count, so a failure
// repeats on every machine and the suite stays fast. `make fuzz` sets FC_RUNS and FC_SEED=random.
import { configureGlobal } from "fast-check";
import { afterEach, vi } from "vitest";

import { setIcons } from "./src/icons/app-icons.ts";
import { NO_ICONS } from "./src/icons/names.ts";
import { NO_DEFAULTS, setComponentDefaults } from "./src/provider/component-defaults.ts";

const DEFAULT_SEED = "42";
// oxlint-disable-next-line node/no-process-env -- the run count and seed come from the make target
const { FC_RUNS = "100", FC_SEED = DEFAULT_SEED } = process.env;

configureGlobal({ numRuns: Number(FC_RUNS), ...(FC_SEED === "random" ? {} : { seed: Number(FC_SEED) }) });

// Files share one module graph (isolate: false), and a root PolymorphProvider sets these for the whole app.
afterEach(() => {
  setIcons(NO_ICONS);
  setComponentDefaults(NO_DEFAULTS);
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
