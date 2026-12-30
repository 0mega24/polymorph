// The public imports: core (index.ts) and the specialised groups built from it. A core part that imports a
// specialised one would pull it into every app.
import fs from "node:fs";
import path from "node:path";

import { expect, test } from "vitest";

const src = import.meta.dirname;
const GROUPS = ["charts", "dates", "inputs", "map-frame", "site", "workspace"];

const read = (...parts: string[]): string => fs.readFileSync(path.join(src, ...parts), "utf8");
const partsOf = (file: string): string[] => [
  ...new Set([...file.matchAll(/components\/(?<part>[^/]+)\//gu)].map((match) => match.groups?.["part"] ?? "")),
];

const core = partsOf(read("index.ts"));
const special = GROUPS.flatMap((group) => partsOf(read(group, "index.ts")));

function importsOf(part: string): string[] {
  const dir = path.join(src, "components", part);
  return fs
    .readdirSync(dir)
    .filter((file) => /\.tsx?$/u.test(file) && !file.includes(".test."))
    .flatMap((file) => [...fs.readFileSync(path.join(dir, file), "utf8").matchAll(/from "\.\.\/(?<part>[a-z-]+)\//gu)])
    .map((match) => match.groups?.["part"] ?? "");
}

test("no part is in two public imports", () => {
  const all = [...core, ...special];

  expect(all.filter((part, index) => all.indexOf(part) !== index)).toStrictEqual([]);
});

test("a core part never imports a specialised part", () => {
  const wrong = core.flatMap((part) =>
    importsOf(part)
      .filter((used) => special.includes(used))
      .map((used) => `${part} imports ${used}`),
  );

  expect(core.length).toBeGreaterThan(0);
  expect(wrong).toStrictEqual([]);
});
