// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { NativeSelect, NativeSelectOption } from "./native-select.tsx";

afterEach(cleanup);

test("is a native select with a decorative chevron", () => {
  const onChange = vi.fn<(value: string) => void>();
  const { container } = render(
    <NativeSelect
      aria-label="Fruit"
      defaultValue="apple"
      onChange={(event) => {
        onChange(event.target.value);
      }}
    >
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="pear">Pear</NativeSelectOption>
    </NativeSelect>,
  );
  const select = screen.getByRole("combobox", { name: "Fruit" });
  fireEvent.change(select, { target: { value: "pear" } });

  expect(onChange).toHaveBeenCalledWith("pear");
  expect(select.dataset["size"]).toBe("md");
  expect(screen.getByRole("option", { name: "Pear" }).dataset["slot"]).toBe("native-select-option");
  expect(container.querySelector("[data-slot=native-select-icon] svg")?.getAttribute("aria-hidden")).toBe("true");
});

test("small size keeps the 44px touch height", () => {
  render(
    <NativeSelect aria-label="Size" size="sm">
      <NativeSelectOption>One</NativeSelectOption>
    </NativeSelect>,
  );
  const select = screen.getByRole("combobox");

  expect(select.dataset["size"]).toBe("sm");
  expect(select.className).toContain("h-8");
  expect(select.className).toContain("pointer-coarse:h-11");
});
