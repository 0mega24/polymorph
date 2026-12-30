import { expect, test } from "vitest";

import { findProblems } from "./lint-classes.ts";

test("flags physical-direction classes, including with variants and negatives", () => {
  const src = `const a = "ml-2 md:pr-4 -left-1 rounded-l-md rounded-tr-lg border-r text-right";`;

  expect(findProblems(src)).toHaveLength(7);
});

test("allows logical classes and look-alikes", () => {
  const src = `cn("ms-2 pe-4 start-0 rounded-s-md border-e text-end place-items-center prose inline-flex left")`;

  expect(findProblems(src)).toStrictEqual([]);
});

test("flags hover-only reveals unless focus or touch also reveals", () => {
  expect(findProblems(`"opacity-0 group-hover:opacity-100"`)).toHaveLength(1);
  expect(findProblems(`"opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"`)).toStrictEqual([]);
  expect(findProblems(`"opacity-0 group-hover:opacity-100 pointer-coarse:opacity-100"`)).toStrictEqual([]);
});

test("flags colours that are fixed at the page root", () => {
  expect(findProblems(`"[scrollbar-color:var(--color-border)_transparent]"`)).toHaveLength(1);
  expect(findProblems(`"[scrollbar-color:var(--border)_transparent]"`)).toStrictEqual([]);
});
