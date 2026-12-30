import path from "node:path";

import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // _templates holds blank files to copy, not tests of this package.
    exclude: [...configDefaults.exclude, "_templates/**"],
    // Seed and run count of the property tests. An absolute path: Stryker runs vitest from its sandbox root.
    setupFiles: [path.join(import.meta.dirname, "vitest.setup.ts")],
    testTimeout: 20_000,
    // One module graph per worker: most of the time went to loading React and the DOM again for each file.
    // vitest.setup.ts resets the app-wide state, so no test depends on the file before it.
    isolate: false,
    sequence: { shuffle: { files: true } },
    // Keeps local runs (and the pre-commit hook) from saturating the machine.
    maxWorkers: 4,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      // The bin wrapper only wires process I/O to run(), which the CLI tests cover.
      exclude: ["src/**/*.test.{ts,tsx}", "src/cli/index.ts"],
      reporter: ["text-summary", "text", "html"],
      thresholds: { lines: 95, functions: 95, statements: 95, branches: 90 },
    },
  },
});
