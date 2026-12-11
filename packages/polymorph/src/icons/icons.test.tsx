// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, test } from "vitest";

import { heroicons } from "./adapters/heroicons.ts";
import { hugeicons } from "./adapters/hugeicons.ts";
import { lucide } from "./adapters/lucide.ts";
import { phosphor } from "./adapters/phosphor.ts";
import { radix } from "./adapters/radix.ts";
import { remix } from "./adapters/remix.ts";
import { tabler } from "./adapters/tabler.ts";
import { Icon, IconProvider } from "./icon.tsx";
import { ICON_NAMES } from "./names.ts";
import type { IconSet } from "./names.ts";

afterEach(cleanup);

function Custom(): React.ReactElement {
  return <svg data-custom="" />;
}

const adapters: Record<string, IconSet> = { lucide, tabler, phosphor, heroicons, radix, hugeicons, remix };

describe.each(Object.entries(adapters))("%s adapter", (_, set) => {
  test("only uses known names, and every name renders an svg", () => {
    for (const key of Object.keys(set)) {
      expect(ICON_NAMES).toContain(key);
    }
    const { container } = render(
      <IconProvider icons={set}>
        {ICON_NAMES.map((name) => (
          <Icon key={name} name={name} className="extra" />
        ))}
      </IconProvider>,
    );
    const svgs = container.querySelectorAll("svg");

    expect(svgs).toHaveLength(ICON_NAMES.length);

    for (const svg of svgs) {
      expect(svg.getAttribute("aria-hidden")).toBe("true");
      expect(svg.getAttribute("class")).toContain("size-[1em]");
      expect(svg.getAttribute("class")).toContain("extra");
    }
  });
});

test.each(Object.entries(adapters))("%s covers nearly every name (gaps fall back to built-in glyphs)", (_, set) => {
  expect(Object.keys(set).length).toBeGreaterThanOrEqual(ICON_NAMES.length - 2);
});

test("without a provider, built-in glyphs render", () => {
  const { container } = render(<Icon name="chevron-down" />);

  expect(container.querySelector("svg path")?.getAttribute("d")).toBe("m6 9 6 6 6-6");
});

test("a partial custom set falls back per icon", () => {
  const { container } = render(
    <IconProvider icons={{ check: Custom }}>
      <Icon name="check" />
      <Icon name="close" />
    </IconProvider>,
  );

  expect(container.querySelectorAll("svg[data-custom]")).toHaveLength(1);
  expect(container.querySelectorAll("svg")).toHaveLength(2);
});
