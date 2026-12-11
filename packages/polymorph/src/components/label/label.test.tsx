// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PolymorphProvider } from "../../provider/provider.tsx";
import { Label } from "./label.tsx";

afterEach(cleanup);

test("names its control", () => {
  render(
    <>
      <Label htmlFor="email">Email</Label>
      <input id="email" />
    </>,
  );
  const input = screen.getByRole("textbox", { name: "Email" });

  expect(input.id).toBe("email");
  expect(screen.getByText("Email").dataset["slot"]).toBe("label");
});

test("merges provider defaults under its own className", () => {
  render(
    <PolymorphProvider components={{ Label: { className: "text-lg" } }}>
      <Label className="italic">Name</Label>
    </PolymorphProvider>,
  );
  const label = screen.getByText("Name");

  expect(label.className).toContain("text-lg");
  expect(label.className).toContain("italic");
  expect(label.className).not.toContain("text-sm");
});
