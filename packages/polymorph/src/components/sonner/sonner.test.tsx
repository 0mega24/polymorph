// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { Direction } from "radix-ui";
import { toast } from "sonner";
import { afterEach, expect, test, vi } from "vitest";

import { Toaster } from "./sonner.tsx";

afterEach(() => {
  act(() => {
    toast.dismiss();
  });
  cleanup();
  vi.unstubAllGlobals();
});

function stubViewport(expanded: boolean) {
  vi.stubGlobal("matchMedia", (media: string) => ({
    media,
    matches: expanded,
    addEventListener: vi.fn<() => void>(),
    removeEventListener: vi.fn<() => void>(),
  }));
}

async function showToast(): Promise<HTMLElement> {
  act(() => {
    toast("Saved", { description: "All changes are stored." });
  });
  const title = await screen.findByText("Saved");
  const list = title.closest<HTMLElement>("[data-sonner-toaster]");
  if (!list) {
    throw new Error("toaster list not rendered");
  }
  return list;
}

test("bottom-centre on compact screens, themed with the preset's popover tokens", async () => {
  stubViewport(false);
  render(<Toaster />);
  const list = await showToast();

  expect(list.dataset["yPosition"]).toBe("bottom");
  expect(list.dataset["xPosition"]).toBe("center");
  expect(list.style.getPropertyValue("--normal-bg")).toBe("var(--popover)");
  expect(list.style.getPropertyValue("--mobile-offset-bottom")).toBe("calc(1rem + env(safe-area-inset-bottom))");
  expect(screen.getByText("All changes are stored.").className).toContain("text-popover-foreground/70!");
});

test("bottom-end on expanded screens, following the text direction", async () => {
  stubViewport(true);
  render(
    <Direction.Provider dir="rtl">
      <Toaster />
    </Direction.Provider>,
  );
  const list = await showToast();

  expect(list.dataset["xPosition"]).toBe("left");
  expect(list.getAttribute("dir")).toBe("rtl");
});

test("explicit position, dir and class names win", async () => {
  stubViewport(true);
  render(<Toaster position="top-center" dir="auto" toastOptions={{ classNames: { description: "italic" } }} />);
  const list = await showToast();

  expect(list.dataset["yPosition"]).toBe("top");
  expect(screen.getByText("All changes are stored.").className).toContain("italic");
});
