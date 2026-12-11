// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { Direction } from "radix-ui";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { run } from "../cli/run.ts";
import { Button } from "../components/button/button.tsx";
import { Icon } from "../icons/icon.tsx";
import { encode } from "../preset/codec.ts";
import { DEFAULT_CONFIG } from "../preset/fields.ts";
import { PolymorphProvider } from "./provider.tsx";
import { StaticThemeScope } from "./static-theme-scope.tsx";
import { ThemeScope } from "./theme-scope.tsx";

afterEach(cleanup);

function Star() {
  return <b>star</b>;
}

function ShowDir() {
  return <span>{Direction.useDirection()}</span>;
}

test("component defaults apply under the props, and className is merged", () => {
  render(
    <PolymorphProvider components={{ Button: { variant: "outline", size: "lg", className: "tracking-wide" } }}>
      <Button>Default</Button>
      <Button size="sm" className="px-8">
        Override
      </Button>
    </PolymorphProvider>,
  );
  const a = screen.getByRole("button", { name: "Default" }).className;

  expect(a).toContain("border-(color:--pm-outline-border");
  expect(a).toContain("h-10");
  expect(a).toContain("tracking-wide");

  const b = screen.getByRole("button", { name: "Override" }).className;

  expect(b).toContain("h-8");
  expect(b).toContain("px-8");
  expect(b).toContain("tracking-wide");
});

test("dir reaches Radix components", () => {
  render(
    <PolymorphProvider dir="rtl">
      <ShowDir />
    </PolymorphProvider>,
  );

  expect(screen.getByText("rtl").textContent).toBe("rtl");
});

test("a nested provider without icons or dir keeps the parent's", () => {
  render(
    <PolymorphProvider dir="rtl" icons={{ check: Star }}>
      <PolymorphProvider components={{ Card: {} }}>
        <ShowDir />
        <Icon name="check" />
      </PolymorphProvider>
    </PolymorphProvider>,
  );

  expect(screen.getByText("rtl").textContent).toBe("rtl");
  expect(screen.getByText("star").textContent).toBe("star");
});

test("themeScope renders scoped preset CSS on the server", () => {
  const code = encode({ ...DEFAULT_CONFIG, brandHue: 30 });
  const html = renderToString(<ThemeScope preset={code}>hi</ThemeScope>);

  expect(html).toContain(`data-pm-preset="${code}"`);
  expect(html).toContain(`[data-pm-preset="${code}"] {`);
  expect(() => renderToString(<ThemeScope preset="nope">hi</ThemeScope>)).toThrow(/Invalid Polymorph preset code/u);
});

test("themeScope sets --pm-progress from the progress prop and keeps the caller's style", () => {
  const html = renderToString(
    <ThemeScope preset={encode(DEFAULT_CONFIG)} progress={62} style={{ color: "red" }}>
      hi
    </ThemeScope>,
  );

  expect(html).toContain("--pm-progress:62%");
  expect(html).toContain("color:red");
  expect(renderToString(<ThemeScope preset={encode(DEFAULT_CONFIG)}>hi</ThemeScope>)).not.toContain("--pm-progress");
});

test("staticThemeScope with the CSS from `polymorph preset css` renders what ThemeScope renders", () => {
  const code = encode({ ...DEFAULT_CONFIG, brandHue: 30 });
  const logs: string[] = [];
  run(["preset", "css", code], {
    cwd: ".",
    log: (line) => {
      logs.push(line);
    },
    install: () => {
      throw new Error("preset css installs nothing");
    },
  });
  const css = String(logs.at(-1));

  expect(
    renderToString(
      <StaticThemeScope preset={code} css={css} progress={40} style={{ color: "red" }}>
        hi
      </StaticThemeScope>,
    ),
  ).toBe(
    renderToString(
      <ThemeScope preset={code} progress={40} style={{ color: "red" }}>
        hi
      </ThemeScope>,
    ),
  );
});
