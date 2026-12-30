import fs from "node:fs";
import path from "node:path";

import { configDefaults, defineConfig } from "vitest/config";

// One test project per public import, so each has its own CI job: `vitest run --project charts`.
// The parts of a group are the ones its index.ts exports; core is everything else.
const src = path.join(import.meta.dirname, "src");
const foldersOf = (group: string): string[] => {
  const index = fs.readFileSync(path.join(src, group, "index.ts"), "utf8");
  const parts = [...index.matchAll(/components\/(?<part>[^/]+)\//gu)].map((match) => match.groups?.["part"] ?? "");
  return [...new Set(parts)].map((part) => `src/components/${part}`);
};
const special: Record<string, string[]> = {
  ...Object.fromEntries(
    ["charts", "dates", "inputs", "map-frame", "site", "workspace"].map((group) => [group, foldersOf(group)]),
  ),
  preset: ["src/preset", "src/cli"],
};
const notCore = Object.values(special).flat();

const tests = (folders: readonly string[]): string[] => folders.map((folder) => `${folder}/**/*.test.{ts,tsx}`);
const code = (folders: readonly string[]): string[] => folders.map((folder) => `${folder}/**/*.{ts,tsx}`);

// CI sets PART_GROUP, and the coverage limits then hold for that group alone. Without it they hold for the package.
const group = process.env["PART_GROUP"];
const covered = group === undefined || group === "core" ? ["src"] : (special[group] ?? []);

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "core",
          include: tests(["src", "scripts"]),
          exclude: [...configDefaults.exclude, ...tests(notCore)],
        },
      },
      ...Object.entries(special).map(([name, folders]) => ({
        extends: true as const,
        test: { name, include: tests(folders) },
      })),
    ],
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
      include: code(covered),
      // The bin wrapper only wires process I/O to run(), which the CLI tests cover.
      exclude: ["src/**/*.test.{ts,tsx}", "src/cli/index.ts", ...(group === "core" ? code(notCore) : [])],
      reporter: ["text-summary", "text", "html"],
      thresholds: { lines: 95, functions: 95, statements: 95, branches: 90 },
    },
  },
});
