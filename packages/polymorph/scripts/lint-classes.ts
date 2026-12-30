// Tailwind rules oxlint can't check, for library source:
// 1. No physical-direction classes (ml-, pr-, left-, text-right, …): use logical ones (ms-, pe-, start-, text-end) so RTL works.
// 2. No hover-only reveals: anything shown on group/peer hover must also show on focus or on touch screens.
// 3. No var(--color-*): Tailwind sets those on :root, so a dark or ThemeScope part keeps the page's colour. Use var(--muted).
// Run: node scripts/lint-classes.ts  (part of `pnpm lint`)
import fs from "node:fs";
import path from "node:path";

// Bare words like "left" are allowed: they are prop values (e.g. side="left"), not Tailwind classes.
const PHYSICAL =
  /^-?(?:ml|mr|pl|pr|left|right|scroll-m[lr]|scroll-p[lr])-|^(?:border-[lr]|rounded-[lr]|rounded-[tb][lr])(?:-|$)|^text-(?:left|right)$/u;
const REVEAL = /^(?:group|peer)-hover:(?:opacity-100|visible|block|flex|inline-flex|grid)$/u;
const ALTERNATIVE =
  /(?:^|:)(?:group-focus-within|peer-focus-visible|group-focus-visible|focus-within|focus-visible|pointer-coarse):/u;
const STRING_LITERAL = /(?<quote>["'`])(?<text>(?:(?!\k<quote>)[^\\]|\\.)*)\k<quote>/gu;

const ROOT_COLOR = /--color-/u;

function problemsInString(text: string): string[] {
  const tokens = text.split(/\s+/u).filter(Boolean);
  return tokens.flatMap((token) => {
    const utility = token.split(":").at(-1) ?? "";
    const problems: string[] = [];
    if (PHYSICAL.test(utility)) {
      problems.push(`physical direction class "${token}": use a logical one (ms-/me-/ps-/pe-/start-/end-)`);
    }
    if (REVEAL.test(token) && !tokens.some((other) => ALTERNATIVE.test(other))) {
      problems.push(`hover-only reveal "${token}": also reveal on focus-within/focus-visible or pointer-coarse`);
    }
    if (ROOT_COLOR.test(token)) {
      problems.push(`root colour "${token}": use the theme variable, e.g. var(--muted), not var(--color-muted)`);
    }
    return problems;
  });
}

export function findProblems(source: string): string[] {
  return [...source.matchAll(STRING_LITERAL)].flatMap((match) => problemsInString(match.groups?.["text"] ?? ""));
}

function* sourceFiles(dir: string): Generator<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* sourceFiles(file);
    } else if (/\.tsx?$/u.test(entry.name) && !/\.test\.tsx?$/u.test(entry.name)) {
      yield file;
    }
  }
}

if (process.argv[1] === import.meta.filename) {
  const root = path.join(import.meta.dirname, "../src");
  const problems = [...sourceFiles(root)].flatMap((file) =>
    findProblems(fs.readFileSync(file, "utf8")).map((problem) => `${file}: ${problem}`),
  );
  for (const problem of problems) {
    console.error(problem);
  }
  if (problems.length > 0) {
    process.exitCode = 1;
  }
}
