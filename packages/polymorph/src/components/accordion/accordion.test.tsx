// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion.tsx";

afterEach(cleanup);

function Example() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="a">
        <AccordionTrigger>First</AccordionTrigger>
        <AccordionContent>First answer</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionContent className="text-base">Second answer</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

test("clicking a trigger opens its panel and closes it again", () => {
  render(<Example />);
  const first = screen.getByRole("button", { name: "First" });

  expect(first.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByText("First answer")).toBeNull();

  fireEvent.click(first);

  expect(first.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByRole("region", { name: "First" }).textContent).toBe("First answer");

  fireEvent.click(first);

  expect(first.getAttribute("aria-expanded")).toBe("false");
});

test("the chevron is decorative and rotates when open", () => {
  render(<Example />);
  const icon = screen.getByRole("button", { name: "First" }).querySelector("svg");

  expect(icon?.getAttribute("aria-hidden")).toBe("true");
  expect(icon?.getAttribute("class")).toContain("group-data-[state=open]/accordion-trigger:rotate-180");
});

test("arrow keys, Home and End move focus between triggers", () => {
  render(<Example />);
  const first = screen.getByRole("button", { name: "First" });
  const second = screen.getByRole("button", { name: "Second" });
  act(() => {
    first.focus();
  });
  fireEvent.keyDown(first, { key: "ArrowDown" });

  expect(document.activeElement).toBe(second);

  fireEvent.keyDown(second, { key: "ArrowDown" });

  expect(document.activeElement).toBe(first);

  fireEvent.keyDown(first, { key: "End" });

  expect(document.activeElement).toBe(second);

  fireEvent.keyDown(second, { key: "Home" });

  expect(document.activeElement).toBe(first);
});

test("className on the content styles the inner padding box", () => {
  render(
    <Accordion type="multiple" defaultValue={["b"]}>
      <AccordionItem value="b">
        <AccordionTrigger>Second</AccordionTrigger>
        <AccordionContent className="text-base">Second answer</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );

  expect(screen.getByText("Second answer").className).toContain("text-base");
  expect(screen.getByText("Second answer").parentElement?.dataset["slot"]).toBe("accordion-content");
});
