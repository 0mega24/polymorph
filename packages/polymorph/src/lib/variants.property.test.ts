import { assert, constant, constantFrom, integer, oneof, option, property, record, tuple, array } from "fast-check";
import type { Arbitrary } from "fast-check";
import { expect, test } from "vitest";

import { variants } from "./variants.ts";

// Class names are unique words that tailwind-merge does not know, so cn keeps each one: the output order
// is then exactly the recipe's order. Random structure, fixed names.
type Key = string | boolean;
type Axis = { keys: Key[]; classes: string[] };
type Spec = {
  base: string;
  axes: Axis[];
  defaults: (Key | undefined)[];
  compounds: { when: (Key | undefined)[]; cls: string }[];
  choice: (Key | undefined)[];
  cls: string;
  className: string;
};

const maybe = (word: string): Arbitrary<string> => constantFrom(word, "");
const words = (prefix: string, length: number): Arbitrary<string>[] =>
  Array.from({ length }, (_, j) => maybe(`${prefix}${j}`));

const boolAxis = (i: number): Arbitrary<Axis> =>
  tuple(maybe(`a${i}t`), maybe(`a${i}f`)).map((classes) => ({ keys: [true, false], classes }));
const listAxis = (i: number): Arbitrary<Axis> =>
  integer({ min: 1, max: 3 })
    .chain((length) => tuple(...words(`a${i}v`, length)))
    .map((classes) => ({ keys: classes.map((_, j) => `v${j}`), classes }));
const axis = (i: number): Arbitrary<Axis> => oneof(boolAxis(i), listAxis(i));

const pick = (a: Axis): Arbitrary<Key | undefined> => option(constantFrom(...a.keys), { nil: undefined });
const picks = (axes: Axis[]): Arbitrary<(Key | undefined)[]> => tuple(...axes.map((a) => pick(a)));
const compounds = (axes: Axis[]): Arbitrary<Spec["compounds"]> =>
  array(picks(axes), { maxLength: 3 }).map((list) => list.map((when, c) => ({ when, cls: `c${c}` })));

const specFor = (axes: Axis[]): Arbitrary<Spec> =>
  record({
    base: maybe("base"),
    axes: constant(axes),
    defaults: picks(axes),
    compounds: compounds(axes),
    choice: picks(axes),
    cls: maybe("cls"),
    className: maybe("cname"),
  });
const spec = integer({ min: 0, max: 3 })
  .chain((length) => tuple(...Array.from({ length }, (_, i) => axis(i))))
  .chain((axes) => specFor(axes));

const byAxis = <Value>(values: Value[]): Record<string, Value> =>
  Object.fromEntries(values.flatMap((value, i) => (value === undefined ? [] : [[`x${i}`, value]])));
const axisValues = (a: Axis): Record<string, string | undefined> =>
  Object.fromEntries(a.keys.map((key, j) => [String(key), a.classes[j]]));

/** The order the recipe must give: base, each axis (choice, else default), matching compounds, class, className. */
function expected(s: Spec): string {
  const chosen = s.axes.map((_, i) => s.choice[i] ?? s.defaults[i]);
  const axisClasses = s.axes.map((a, i) => a.classes[a.keys.indexOf(chosen[i] ?? "")] ?? "");
  const matches = (when: (Key | undefined)[]): boolean =>
    when.every((value, i) => value === undefined || value === chosen[i]);
  const compound = s.compounds.filter(({ when }) => matches(when)).map(({ cls }) => cls);
  return [s.base, ...axisClasses, ...compound, s.cls, s.className].filter(Boolean).join(" ");
}

// variants is typed from literal options; generated options are checked at runtime only.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const untypedVariants = variants as unknown as (options: object) => (props: object) => string;

function actual(s: Spec): string {
  const recipe = untypedVariants({
    base: s.base,
    variants: byAxis(s.axes.map((a) => axisValues(a))),
    defaultVariants: byAxis(s.defaults),
    compoundVariants: s.compounds.map(({ when, cls }) => ({ ...byAxis(when), class: cls })),
  });
  // A first call with the defaults fills the recipe's memo, so a memo key that misses an axis gives the wrong classes.
  recipe({});
  return recipe({ ...byAxis(s.choice), class: s.cls, className: s.className });
}

test("classes come in the order base, axes, compounds, class, className, with defaults filling gaps", async () => {
  await assert(
    property(spec, (s) => {
      expect(actual(s)).toBe(expected(s));
    }),
  );
});
