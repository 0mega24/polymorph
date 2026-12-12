// @vitest-environment happy-dom
import { expect, test, vi } from "vitest";

import { dismissHandlers } from "./overlay-options.ts";

const outside = () =>
  new CustomEvent("dismissableLayer.focusOutside", {
    cancelable: true,
    detail: { originalEvent: new FocusEvent("focusin") },
  });

test.each([
  [{}, false],
  [{ closeOnOutsideClick: true, closeOnEscape: true }, false],
  [{ closeOnOutsideClick: false, closeOnEscape: false }, true],
])("options %j: prevented is %s, app handlers still run", (options, prevented) => {
  const onInteractOutside = vi.fn<() => void>();
  const onEscapeKeyDown = vi.fn<() => void>();
  const handlers = dismissHandlers(options, { onInteractOutside, onEscapeKeyDown });
  const pointer = outside();
  const key = new KeyboardEvent("keydown", { key: "Escape", cancelable: true });

  handlers.onInteractOutside(pointer);
  handlers.onEscapeKeyDown(key);

  expect(pointer.defaultPrevented).toBe(prevented);
  expect(key.defaultPrevented).toBe(prevented);
  expect(onInteractOutside).toHaveBeenCalledWith(pointer);
  expect(onEscapeKeyDown).toHaveBeenCalledWith(key);
});
