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
