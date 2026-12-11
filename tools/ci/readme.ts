// Rewrites the generated blocks of README.md, so its numbers and code come from commands and files, not from typing.
// Needs: make bundle, a unit test run with coverage, and make mutants. Run: make readme
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { presets } from "../../e2e/presets.ts";
import { run } from "../../packages/polymorph/src/cli/run.ts";

const root = path.resolve(import.meta.dirname, "../..");
const readmeFile = path.join(root, "README.md");

type Row = Record<string, unknown>;

const isRecord = (value: unknown): value is Row => typeof value === "object" && value !== null && !Array.isArray(value);

/** A changed or missing field must stop the run: a README number is true or absent. */
function numberAt(value: unknown, where: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${where} is not a number.`);
  }
  return value;
}

function read(file: string, hint: string): string {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) {
    throw new Error(`${file} is missing: run ${hint} first.`);
  }
  return fs.readFileSync(full, "utf8");
}

function readJson(file: string, hint: string): Row {
  const parsed: unknown = JSON.parse(read(file, hint));
  if (!isRecord(parsed)) {
    throw new Error(`${file} is not a JSON object.`);
  }
  return parsed;
}

/** Same formula as the "% score" of Stryker's clear-text table. */
function mutationScore(): { score: string; mutants: number } {
  const report = readJson("reports/mutation/mutation.json", "make mutants");
  const files = isRecord(report["files"]) ? Object.values(report["files"]) : [];
  const counts = new Map<string, number>();
  for (const file of files) {
    const mutants = isRecord(file) && Array.isArray(file["mutants"]) ? file["mutants"] : [];
    for (const mutant of mutants) {
      const status = isRecord(mutant) ? String(mutant["status"]) : "";
      counts.set(status, (counts.get(status) ?? 0) + 1);
    }
  }
  const count = (status: string): number => counts.get(status) ?? 0;
  const detected = count("Killed") + count("Timeout");
  const mutants = detected + count("Survived") + count("NoCoverage");
  if (mutants === 0) {
    throw new Error("reports/mutation/mutation.json has no mutants.");
  }
  return { score: ((detected / mutants) * 100).toFixed(2), mutants };
}

function glance(): string {
  const { numTotalTests } = readJson("packages/polymorph/coverage/tests.json", "make readme");
  const tests = numberAt(numTotalTests, "tests.json numTotalTests");
  const { total } = readJson("packages/polymorph/coverage/coverage-summary.json", "make readme");
  const pct = (kind: string): number => {
    const part = isRecord(total) ? total[kind] : undefined;
    return numberAt(isRecord(part) ? part["pct"] : undefined, `coverage-summary.json total.${kind}.pct`);
  };
  const mutation = mutationScore();
  const sizes = readJson("tools/bundle/report/sizes.json", "make bundle");
  // True because make bundle, a prerequisite of make readme, fails when an entry is over its budget.
  return [
    `- ${tests} unit tests.`,
    `- Coverage: ${pct("lines")}% of lines, ${pct("branches")}% of branches.`,
    `- Mutation score: ${mutation.score}% of ${mutation.mutants} mutants in the code that \`stryker.config.json\` mutates.`,
    `- ${Object.keys(sizes).length} bundle entries, each under its gzip budget. \`button\` adds ${numberAt(sizes["button"], "sizes.json button")} bytes.`,
  ].join("\n");
}

function makeHelp(): string {
  const help = execFileSync("make", ["-s", "--no-print-directory", "help"], { cwd: root, encoding: "utf8" });
  // oxlint-disable-next-line no-control-regex -- the help text has ANSI colour codes
  return `\`\`\`text\n${help.replaceAll(/\u001B\[[0-9;]*m/gu, "").trimEnd()}\n\`\`\``;
}

const storiesFile = "apps/docs/stories/theming.stories.tsx";
// Any preset shows the format; this one is in e2e/presets.ts, so the code stays valid.
const CSS_PRESET = "Warm red";

/** Each `// #region readme:<name>` part of the story file, without its common indent, as block `code-<name>`. */
function storyRegions(): Record<string, string> {
  const lines = read(storiesFile, "git checkout").split("\n");
  const out: Record<string, string> = {};
  for (const [from, line] of lines.entries()) {
    const name = /^\/\/ #region readme:(?<name>\S+)$/u.exec(line)?.groups?.["name"];
    if (name !== undefined) {
      const to = lines.indexOf(`// #endregion readme:${name}`, from);
      if (to === -1) {
        throw new Error(`${storiesFile} needs "// #endregion readme:${name}".`);
      }
      const body = lines.slice(from + 1, to);
      const indent = Math.min(
        ...body.filter((part) => part.trim() !== "").map((part) => /^ */u.exec(part)?.[0].length ?? 0),
      );
      out[`code-${name}`] = `\`\`\`tsx\n${body.map((part) => part.slice(indent)).join("\n")}\n\`\`\``;
    }
  }
  return out;
}

/** The command as a user types it, then its output, which the CLI prints from this source tree. */
function presetCss(): string {
  const code = presets[CSS_PRESET];
  if (code === undefined) {
    throw new Error(`No preset named ${CSS_PRESET} in e2e/presets.ts.`);
  }
  const lines: string[] = [];
  // The same run() as the bin; it prints through env.log, so no child process is needed.
  run(["preset", "css", code], {
    cwd: root,
    log: (line) => {
      lines.push(line);
    },
    install: () => {
      throw new Error("preset css installs nothing");
    },
  });
  const css = lines.join("\n").trim();
  const command = `\`\`\`sh\npnpm exec polymorph preset css ${code}\n\`\`\``;
  const fence = `\`\`\`css\n${css}\n\`\`\``;
  return css.split("\n").length > 25
    ? `${command}\n\n<details>\n<summary>The CSS</summary>\n\n${fence}\n\n</details>`
    : `${command}\n\n${fence}`;
}

const blocks: Record<string, string> = {
  glance: glance(),
  "make-help": makeHelp(),
  bundle: read("tools/bundle/report/summary.md", "make bundle").trim(),
  ...storyRegions(),
  "preset-css": presetCss(),
};

let readme = fs.readFileSync(readmeFile, "utf8");
for (const [name, body] of Object.entries(blocks)) {
  const start = `<!-- generated:${name} -->`;
  const end = `<!-- end:${name} -->`;
  const from = readme.indexOf(start);
  const to = readme.indexOf(end);
  if (from === -1 || to < from) {
    throw new Error(`README.md needs the markers ${start} and ${end}.`);
  }
  readme = `${readme.slice(0, from + start.length)}\n${body}\n${readme.slice(to)}`;
  console.log(`${name}:\n${body}\n`);
}
fs.writeFileSync(readmeFile, readme);
