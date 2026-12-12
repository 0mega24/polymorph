// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { Steps, StepsItem } from "./steps.tsx";

afterEach(cleanup);

function Example() {
  return (
    <Steps aria-label="Onboarding">
      <StepsItem state="done">Account</StepsItem>
      <StepsItem state="current">Workspace</StepsItem>
      <StepsItem>Invite</StepsItem>
    </Steps>
  );
}

test("renders an ordered list of items with a slot on each part", () => {
  const { container } = render(<Example />);
  const list = screen.getByRole("list", { name: "Onboarding" });

  expect(list.tagName).toBe("OL");
  expect(list.dataset["slot"]).toBe("steps");
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  expect(container.querySelectorAll('li[data-slot="steps-item"]')).toHaveLength(3);
  expect(container.querySelectorAll('[data-slot="steps-marker"]')).toHaveLength(3);
  expect(container.querySelectorAll('[data-slot="steps-label"]')).toHaveLength(3);
});

test("state defaults to todo and is on the item", () => {
  render(<Example />);
  const states = screen.getAllByRole("listitem").map((item) => item.dataset["state"]);

  expect(states).toStrictEqual(["done", "current", "todo"]);
});

test("only the current label has aria-current=step", () => {
  const { container } = render(<Example />);
  const current = container.querySelectorAll('[aria-current="step"][data-slot="steps-label"]');

  expect(current).toHaveLength(1);
  expect(current[0]?.textContent).toBe("Workspace");
});

test("the check glyph is only in a done marker, and markers are hidden from screen readers", () => {
  const { container } = render(<Example />);
  const markers = [...container.querySelectorAll('[data-slot="steps-marker"]')];

  expect(markers.map((marker) => marker.querySelector("svg") !== null)).toStrictEqual([true, false, false]);
  expect(markers.every((marker) => marker.getAttribute("aria-hidden") === "true")).toBe(true);
});

test("asChild puts the label on the link, inside the li, with aria-current", () => {
  render(
    <Steps aria-label="Flow">
      <StepsItem state="current" asChild>
        <a href="/invite">Invite</a>
      </StepsItem>
    </Steps>,
  );
  const link = screen.getByRole("link", { name: "Invite" });

  expect(link.dataset["slot"]).toBe("steps-label");
  expect(link.getAttribute("aria-current")).toBe("step");
  expect(link.closest("li")?.dataset["slot"]).toBe("steps-item");
});

test("className merges on the list and the item", () => {
  render(
    <Steps aria-label="Flow" className="gap-10">
      <StepsItem className="text-lg">One</StepsItem>
    </Steps>,
  );

  expect(screen.getByRole("list").className).toContain("gap-10");
  expect(screen.getByRole("listitem").className).toContain("text-lg");
});

test("renders on the server", () => {
  expect(renderToString(<Example />)).toContain('data-slot="steps-item"');
});
