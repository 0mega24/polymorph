// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Kbd, KbdGroup } from "./kbd.tsx";

afterEach(cleanup);

test("a key is hidden on touch screens by default", () => {
  render(<Kbd>Esc</Kbd>);
  const el = screen.getByText("Esc");

  expect(el.tagName).toBe("KBD");
  expect(el.dataset["slot"]).toBe("kbd");
  expect(el.className).toContain("pointer-coarse:hidden");
});

test("alwaysShow keeps a key visible on touch screens", () => {
  render(<Kbd alwaysShow>Esc</Kbd>);

  expect(screen.getByText("Esc").className).not.toContain("pointer-coarse:hidden");
});

test("a group hides with its keys, and an always-shown group shows them", () => {
  render(
    <>
      <KbdGroup data-testid="hidden">
        <Kbd>Ctrl</Kbd>
      </KbdGroup>
      <KbdGroup data-testid="shown" alwaysShow>
        <Kbd>Shift</Kbd>
      </KbdGroup>
    </>,
  );
  const hidden = screen.getByTestId("hidden");

  expect(hidden.dataset["slot"]).toBe("kbd-group");
  expect(hidden.className).toContain("pointer-coarse:hidden");

  const shown = screen.getByTestId("shown");

  expect(shown.className).not.toContain("pointer-coarse:hidden");
  expect(shown.className).toContain("pointer-coarse:[&_[data-slot=kbd]]:inline-flex");
});
