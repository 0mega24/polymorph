// @vitest-environment happy-dom
// Pins the class string of every variant combination of the server-safe layout groups, so a change in how the
// classes are built (recipe or static map) cannot change what a page renders.
import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, expect, test } from "vitest";

import {
  Center,
  Cluster,
  Cover,
  Frame,
  Grid,
  Reel,
  SidebarLayout,
  Stack,
  Switcher,
  TileGrid,
  centerVariants,
  clusterVariants,
  coverVariants,
  frameVariants,
  gridVariants,
  reelVariants,
  sidebarLayoutVariants,
  stackVariants,
  switcherVariants,
} from "./index.ts";

afterEach(cleanup);

type Props = Record<string, unknown>;
type Axes = Record<string, readonly unknown[]>;

/** Every combination of the axis values, each axis also left out (undefined). */
function combos(axes: Axes): Props[] {
  let all: Props[] = [{}];
  for (const [axis, values] of Object.entries(axes)) {
    all = all.flatMap((props) => [undefined, ...values].map((value) => ({ ...props, [axis]: value })));
  }
  return all;
}

/** The axes of a recipe's variants; "true"/"false" keys become booleans, as components take them. */
function axesOf(variants: Record<string, Record<string, unknown>>): Axes {
  return Object.fromEntries(
    Object.entries(variants).map(([axis, map]) => [
      axis,
      Object.keys(map).map((key) => (key === "true" || key === "false" ? key === "true" : key)),
    ]),
  );
}

function classesOf(Component: ComponentType<Props>, axes: Axes): Record<string, string> {
  const cases = [
    ...combos(axes).map((props) => ({ props, key: JSON.stringify(props) })),
    {
      props: { className: "gap-10 extra" },
      key: "className",
    },
  ];
  return Object.fromEntries(
    cases.map(({ props, key }) => {
      const { container } = render(<Component {...props} />);
      const className = container.firstElementChild?.className ?? "";
      cleanup();
      return [key, className];
    }),
  );
}

const groups: [string, ComponentType<Props>, Axes][] = [
  ["center", Center as ComponentType<Props>, axesOf(centerVariants.variants)],
  ["cluster", Cluster as ComponentType<Props>, axesOf(clusterVariants.variants)],
  ["cover", Cover as ComponentType<Props>, axesOf(coverVariants.variants)],
  ["frame", Frame as ComponentType<Props>, axesOf(frameVariants.variants)],
  ["grid", Grid as ComponentType<Props>, axesOf(gridVariants.variants)],
  ["reel", Reel as ComponentType<Props>, axesOf(reelVariants.variants)],
  ["sidebar-layout", SidebarLayout as ComponentType<Props>, axesOf(sidebarLayoutVariants.variants)],
  ["stack", Stack as ComponentType<Props>, axesOf(stackVariants.variants)],
  ["switcher", Switcher as ComponentType<Props>, axesOf(switcherVariants.variants)],
  ["tile-grid", TileGrid as ComponentType<Props>, { min: Object.keys(gridVariants.variants.min), columns: [2, 3, 4] }],
];

test.each(groups)("%s renders the same classes for every variant combination", (_, Component, axes) => {
  expect(classesOf(Component, axes)).toMatchSnapshot();
});
