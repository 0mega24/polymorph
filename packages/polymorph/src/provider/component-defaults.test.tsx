// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { AppShell } from "../components/app-shell/app-shell.tsx";
import { Button } from "../components/button/button.tsx";
import { Card } from "../components/card/card.tsx";
import { Item } from "../components/item/item.tsx";
import { setComponentDefaults } from "./component-defaults.ts";
import { NO_DEFAULTS } from "./defaults.ts";
import { PolymorphProvider } from "./provider.tsx";

afterEach(() => {
  cleanup();
  setComponentDefaults(NO_DEFAULTS);
});

test("setComponentDefaults reaches a display component without a provider", () => {
  setComponentDefaults({ Card: { className: "tracking-wide", variant: "featured" } });
  render(<Card data-testid="card" />);
  const card = screen.getByTestId("card");

  expect(card.className).toContain("tracking-wide");
  expect(card.dataset["variant"]).toBe("featured");
});

test("the root provider's defaults reach display components; a nested provider's do not", () => {
  render(
    <PolymorphProvider components={{ Card: { className: "tracking-wide" } }}>
      <PolymorphProvider components={{ Card: { className: "italic" } }}>
        <Card data-testid="card" />
      </PolymorphProvider>
    </PolymorphProvider>,
  );
  const card = screen.getByTestId("card");

  expect(card.className).toContain("tracking-wide");
  expect(card.className).not.toContain("italic");
});

test("a provider below a provider without components does not set the app-wide defaults", () => {
  render(
    <PolymorphProvider>
      <PolymorphProvider components={{ Card: { className: "italic" } }}>
        <span />
      </PolymorphProvider>
    </PolymorphProvider>,
  );
  render(<Card data-testid="card" />);

  expect(screen.getByTestId("card").className).not.toContain("italic");
});

test("a root provider without components keeps the defaults set with setComponentDefaults", () => {
  setComponentDefaults({ Card: { className: "tracking-wide" } });
  render(
    <PolymorphProvider>
      <Card data-testid="card" />
    </PolymorphProvider>,
  );

  expect(screen.getByTestId("card").className).toContain("tracking-wide");
});

test("setComponentDefaults reaches Button, AppShell and Item without a provider", () => {
  setComponentDefaults({
    Button: { size: "lg" },
    AppShell: { className: "tracking-wide" },
    Item: { variant: "outline" },
  });
  render(
    <AppShell data-testid="shell">
      <Item data-testid="item" />
      <Button>Save</Button>
    </AppShell>,
  );

  expect(screen.getByTestId("shell").className).toContain("tracking-wide");
  expect(screen.getByTestId("item").dataset["variant"]).toBe("outline");
  expect(screen.getByRole("button").className).toContain("h-10 px-6");
});
