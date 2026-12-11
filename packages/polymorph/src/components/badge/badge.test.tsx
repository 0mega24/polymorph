// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PolymorphProvider } from "../../provider/provider.tsx";
import { Badge } from "./badge.tsx";

afterEach(cleanup);

test("renders a span with the default variant", () => {
  render(<Badge>New</Badge>);
  const el = screen.getByText("New");

  expect(el.tagName).toBe("SPAN");
  expect(el.dataset["slot"]).toBe("badge");
  expect(el.className).toContain("bg-primary");
});

test.each([
  ["secondary", "bg-secondary"],
  ["destructive", "bg-destructive"],
  ["outline", "border-border"],
] as const)("variant %s uses theme tokens", (variant, token) => {
  render(<Badge variant={variant}>Label</Badge>);
  const el = screen.getByText("Label");

  expect(el.className).toContain(token);
  expect(el.className).not.toContain("bg-primary");
});

test("asChild styles a link, which gets a full tap area", () => {
  render(
    <Badge asChild variant="outline">
      <a href="#tag">Tag</a>
    </Badge>,
  );
  const link = screen.getByRole("link", { name: "Tag" });

  expect(link.dataset["slot"]).toBe("badge");
  expect(link.className).toContain("[a&]:hit-area");
});

test("provider defaults apply under the props", () => {
  render(
    <PolymorphProvider components={{ Badge: { variant: "secondary" } }}>
      <Badge>Beta</Badge>
    </PolymorphProvider>,
  );

  expect(screen.getByText("Beta").className).toContain("bg-secondary");
});

test.each([
  ["brand", "bg-brand/20"],
  ["signal", "bg-signal/20"],
  ["muted", "bg-foreground/10"],
] as const)("tinted variant %s is a wash behind normal text", (variant, token) => {
  render(<Badge variant={variant}>Tint</Badge>);
  const el = screen.getByText("Tint");

  expect(el.className).toContain(token);
  expect(el.className).toContain("text-foreground");
  expect(el.className).toContain("rounded-chip");
});
