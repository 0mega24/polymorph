// @vitest-environment happy-dom
// The provider holds three contexts (icons, component defaults, direction). A change in one must re-render the
// parts that read it and nothing else. The children are one element, kept across rerenders, as in an app
// where the provider sits above a tree that does not change.
import { cleanup, render } from "@testing-library/react";
import { Direction } from "radix-ui";
import { afterEach, expect, test } from "vitest";

import { renderCounter } from "../../test/render-count.tsx";
import { Switch } from "../components/switch/switch.tsx";
import { Icon } from "../icons/icon.tsx";
import type { IconSet } from "../icons/names.ts";
import type { ComponentDefaults } from "./defaults.ts";
import { PolymorphProvider } from "./provider.tsx";

afterEach(cleanup);

function Star() {
  return <b>star</b>;
}

function Dot() {
  return <i>dot</i>;
}

function ShowDir() {
  return <span>{Direction.useDirection()}</span>;
}

const { Counted, counts, reset } = renderCounter();
const children = (
  <>
    <Counted id="icon">
      <Icon name="check" />
    </Counted>
    <Counted id="switch">
      <Switch aria-label="Name" />
    </Counted>
    <Counted id="dir">
      <ShowDir />
    </Counted>
    <Counted id="plain">
      <span>plain</span>
    </Counted>
  </>
);

type Setup = { icons: IconSet; components: ComponentDefaults; dir: "ltr" | "rtl" };
const STAR: IconSet = { check: Star };
const DOT: IconSet = { check: Dot };
const LOOSE: ComponentDefaults = { Switch: { className: "gap-1" } };
const TIGHT: ComponentDefaults = { Switch: { className: "gap-3" } };
const start: Setup = { icons: STAR, components: LOOSE, dir: "ltr" };

const tree = ({ icons, components, dir }: Setup) => (
  <PolymorphProvider icons={icons} components={components} dir={dir}>
    {children}
  </PolymorphProvider>
);

/** Renders with `start`, then rerenders with `change` and returns the commits of that rerender. */
function countsAfterChange(change: Partial<Setup>): Record<string, number> {
  const { rerender } = render(tree(start));
  reset();
  rerender(tree({ ...start, ...change }));
  return counts();
}

test.each([
  ["icons", { icons: DOT }, { icon: 1 }],
  ["component defaults", { components: TIGHT }, { switch: 1 }],
  ["direction", { dir: "rtl" }, { dir: 1 }],
  ["nothing", {}, {}],
] as const)("a change of %s re-renders only the parts that read it", (_, change, expected) => {
  expect(countsAfterChange(change)).toStrictEqual(expected);
});
