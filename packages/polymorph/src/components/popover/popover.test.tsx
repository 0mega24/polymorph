// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "./popover.tsx";

afterEach(cleanup);

test("opens from the trigger, uses the popover surface, and closes with Escape", () => {
  render(
    <Popover>
      <PopoverAnchor>
        <span>Anchor</span>
      </PopoverAnchor>
      <PopoverTrigger>Details</PopoverTrigger>
      <PopoverContent aria-label="Details">More information.</PopoverContent>
    </Popover>,
  );
  const trigger = screen.getByRole("button", { name: "Details" });

  expect(trigger.getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(trigger);
  const content = screen.getByRole("dialog", { name: "Details" });

  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(content.dataset["slot"]).toBe("popover-content");
  expect(content.className).toContain("bg-popover");
  expect(content.className).toContain("backdrop-blur-(--pm-surface-blur)");
  expect(screen.getByText("Anchor").parentElement?.dataset["slot"]).toBe("popover-anchor");

  fireEvent.keyDown(content, { key: "Escape" });

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("portals into the given container and merges className", () => {
  const container = document.createElement("div");
  document.body.append(container);
  render(
    <Popover defaultOpen>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent container={container} className="w-96">
        Body
      </PopoverContent>
    </Popover>,
  );
  const content = container.querySelector<HTMLElement>('[data-slot="popover-content"]');

  expect(content?.className).toContain("w-96");
  expect(content?.className).not.toContain("w-72");

  container.remove();
});

test("closeOnEscape=false keeps it open after Escape", () => {
  render(
    <Popover defaultOpen>
      <PopoverContent closeOnEscape={false} aria-label="Details">
        More.
      </PopoverContent>
    </Popover>,
  );
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("dialog")).not.toBeNull();
});
