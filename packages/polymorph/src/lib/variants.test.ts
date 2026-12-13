import { expect, test } from "vitest";

import { variants } from "./variants.ts";

const button = variants({
  base: ["inline-flex", "gap-2"],
  variants: {
    size: { sm: "h-8", md: "h-9" },
    block: { true: "w-full", false: "" },
  },
  compoundVariants: [{ size: "sm", block: true, class: "px-2" }],
  defaultVariants: { size: "md" },
});

test("base, the chosen value of each axis in order, then class and className", () => {
  expect(button()).toBe("inline-flex gap-2 h-9");
  expect(button({ size: "sm", class: "x", className: "y" })).toBe("inline-flex gap-2 h-8 x y");
  expect(button({ size: undefined })).toBe("inline-flex gap-2 h-9");
});

test("boolean axes take true and false; compound classes match chosen and default values", () => {
  expect(button({ block: true })).toBe("inline-flex gap-2 h-9 w-full");
  expect(button({ block: false })).toBe("inline-flex gap-2 h-9");
  expect(button({ size: "sm", block: true })).toBe("inline-flex gap-2 h-8 w-full px-2");
});

test("a value that is not a key of its axis adds no class for that axis, on every call", () => {
  // A caller outside TypeScript can pass any value; the recipe must not reuse another choice's classes for it.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const loose = button as unknown as (props: { size: string }) => string;

  expect(loose({ size: "xl" })).toBe("inline-flex gap-2");
  expect(loose({ size: "xl" })).toBe("inline-flex gap-2");
});

test("className wins conflicts through cn", () => {
  expect(button({ className: "h-12" })).toBe("inline-flex gap-2 h-12");
});

test("slots: each slot gets its classes, its variant classes and its own className", () => {
  const dialog = variants({
    slots: { overlay: "fixed", content: ["grid", "gap-4"] },
    variants: { presentation: { sheet: { content: "bottom-0" }, modal: { content: "inset-0", overlay: "bg-black" } } },
    defaultVariants: { presentation: "sheet" },
  });

  expect(dialog().content()).toBe("grid gap-4 bottom-0");
  expect(dialog().overlay({ className: "z-50" })).toBe("fixed z-50");
  expect(dialog({ presentation: "modal" }).overlay()).toBe("fixed bg-black");
  expect(dialog.variants.presentation.modal.content).toBe("inset-0");
  expect(dialog.defaultVariants).toStrictEqual({ presentation: "sheet" });
});
