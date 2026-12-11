// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { afterEach, expect, test, vi } from "vitest";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip.tsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function stubPointer(coarse: boolean) {
  vi.stubGlobal("matchMedia", (media: string) => ({
    media,
    matches: media === "(pointer: coarse)" ? coarse : false,
    addEventListener: vi.fn<() => void>(),
    removeEventListener: vi.fn<() => void>(),
  }));
}

function tap(el: HTMLElement) {
  fireEvent.pointerDown(el, { pointerType: "touch", button: 0 });
  fireEvent.pointerUp(el, { pointerType: "touch", button: 0 });
  fireEvent.click(el);
}

function Example(props: { onOpenChange?: (open: boolean) => void }) {
  return (
    <TooltipProvider>
      <Tooltip {...props}>
        <TooltipTrigger>Info</TooltipTrigger>
        <TooltipContent>Saved 2 minutes ago</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

test("keyboard focus shows it and Escape hides it", () => {
  stubPointer(false);
  render(<Example />);
  const trigger = screen.getByRole("button", { name: "Info" });
  act(() => {
    trigger.focus();
  });

  expect(screen.getByRole("tooltip").textContent).toBe("Saved 2 minutes ago");
  expect(trigger.dataset["slot"]).toBe("tooltip-trigger");

  fireEvent.keyDown(trigger, { key: "Escape" });

  expect(screen.queryByRole("tooltip")).toBeNull();
});

test("on a coarse pointer, tapping the trigger toggles it", () => {
  stubPointer(true);
  const onOpenChange = vi.fn<(open: boolean) => void>();
  render(<Example onOpenChange={onOpenChange} />);
  const trigger = screen.getByRole("button", { name: "Info" });
  tap(trigger);

  expect(screen.getByRole("tooltip").textContent).toBe("Saved 2 minutes ago");
  expect(onOpenChange).toHaveBeenLastCalledWith(true);

  tap(trigger);

  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

test("with a mouse, clicking the trigger doesn't toggle it open", () => {
  stubPointer(false);
  render(<Example />);
  tap(screen.getByRole("button", { name: "Info" }));

  expect(screen.queryByRole("tooltip")).toBeNull();
});

test("a click without a preceding pointer down (keyboard activation) is left to Radix", () => {
  stubPointer(true);
  render(<Example />);
  fireEvent.click(screen.getByRole("button", { name: "Info" }));

  expect(screen.queryByRole("tooltip")).toBeNull();
});

test("a trigger outside Tooltip (plain Radix root) still works", () => {
  stubPointer(true);
  render(
    <TooltipProvider>
      <TooltipPrimitive.Root defaultOpen>
        <TooltipTrigger>Raw</TooltipTrigger>
        <TooltipContent>Raw tip</TooltipContent>
      </TooltipPrimitive.Root>
    </TooltipProvider>,
  );
  tap(screen.getByRole("button", { name: "Raw" }));

  expect(screen.queryByRole("tooltip")).toBeNull();
});

test("controlled open, and portals into the given container", () => {
  stubPointer(false);
  const container = document.createElement("div");
  document.body.append(container);
  render(
    <Tooltip open>
      <TooltipTrigger>Help</TooltipTrigger>
      <TooltipContent container={container} className="max-w-xs">
        Tip
      </TooltipContent>
    </Tooltip>,
  );
  const content = container.querySelector<HTMLElement>('[data-slot="tooltip-content"]');

  expect(content?.className).toContain("bg-foreground");
  expect(content?.className).toContain("max-w-xs");

  container.remove();
});
