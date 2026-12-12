// @vitest-environment happy-dom
import { renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { useListboxContext } from "./use-listbox.ts";

test("useListboxContext throws a clear error outside a Combobox", () => {
  const error = vi.spyOn(console, "error").mockReturnValue();

  expect(() => renderHook(() => useListboxContext())).toThrow(/inside a Combobox/u);

  error.mockRestore();
});
