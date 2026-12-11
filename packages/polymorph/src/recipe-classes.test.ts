// Pins the class strings of every recipe for every variant combination (each slot of a slot recipe), so a change
// in how recipes are built cannot change what a component renders.
import { expect, test } from "vitest";

import { toasterVariants } from "./components/sonner/sonner.styles.ts";
// oxlint-disable-next-line import/no-namespace -- the test reads every export to find the recipes
import * as api from "./index.ts";

type Props = Record<string, unknown>;
type SlotFn = (props?: Props) => string;
type Recipe = ((props?: Props) => string | Record<string, SlotFn>) & {
  variants?: Record<string, Record<string, unknown>>;
};

/** Every combination of the axis values, each axis also left out (undefined); "true"/"false" keys as booleans. */
function combos(recipe: Recipe): Props[] {
  let all: Props[] = [{}];
  for (const [axis, map] of Object.entries(recipe.variants ?? {})) {
    const values = Object.keys(map).map((key) => (key === "true" || key === "false" ? key === "true" : key));
    all = all.flatMap((props) => [undefined, ...values].map((value) => ({ ...props, [axis]: value })));
  }
  return all;
}

function classesOf(recipe: Recipe): Record<string, string> {
  const out: Record<string, string> = {};
  for (const props of [...combos(recipe), { className: "extra p-0" }, { class: "extra", className: "p-0" }]) {
    const key = JSON.stringify(props);
    const result = recipe(props);
    if (typeof result === "string") {
      out[key] = result;
    } else {
      for (const [slot, fn] of Object.entries(result)) {
        out[`${key} ${slot}`] = fn();
        out[`${key} ${slot} +className`] = fn({ className: "extra p-0" });
      }
    }
  }
  return out;
}

const isRecipe = (value: unknown): value is Recipe => typeof value === "function";

// Every public `*Variants` export, plus the Toaster recipe (not exported: Toaster takes no variant props).
const named = Object.entries({ ...api, toasterVariants }).filter(([name]) => name.endsWith("Variants"));
const recipes: [string, Recipe][] = named.flatMap(([name, recipe]) =>
  isRecipe(recipe) ? [[name, recipe] as [string, Recipe]] : [],
);

test("every *Variants export is a recipe", () => {
  expect(recipes.map(([name]) => name)).toStrictEqual(named.map(([name]) => name));
  expect(recipes.length).toBeGreaterThanOrEqual(32);
});

test.each(recipes)("%s gives the same classes for every variant combination", (_, recipe) => {
  expect(classesOf(recipe)).toMatchSnapshot();
});
