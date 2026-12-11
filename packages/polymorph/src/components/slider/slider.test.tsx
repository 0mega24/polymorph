// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Slider } from "./slider.tsx";

afterEach(cleanup);

test("arrow keys step the value; the label names the thumb", () => {
  const onValueChange = vi.fn<(value: number[]) => void>();
  render(<Slider aria-label="Volume" defaultValue={[50]} onValueChange={onValueChange} />);
  const thumb = screen.getByRole("slider", { name: "Volume" });
  fireEvent.keyDown(thumb, { key: "ArrowRight" });

  expect(onValueChange).toHaveBeenLastCalledWith([51]);

  fireEvent.keyDown(thumb, { key: "End" });

  expect(thumb.getAttribute("aria-valuenow")).toBe("100");
  expect(thumb.className).toContain("hit-area");
});

test("renders one thumb per value", () => {
  render(<Slider aria-labelledby="price" value={[20, 80]} min={0} max={200} />);
  const thumbs = screen.getAllByRole("slider");

  expect(thumbs).toHaveLength(2);
  expect(thumbs.map((thumb) => thumb.getAttribute("aria-valuenow"))).toStrictEqual(["20", "80"]);
  expect(thumbs[0]?.getAttribute("aria-labelledby")).toBe("price");
  expect(thumbs[0]?.getAttribute("aria-valuemax")).toBe("200");
});

test("starts with a single thumb at the minimum", () => {
  render(<Slider aria-label="Level" min={10} />);
  const thumb = screen.getByRole("slider");

  expect(thumb.getAttribute("aria-valuenow")).toBe("10");
  expect(thumb.closest<HTMLElement>("[data-slot=slider]")?.dataset["orientation"]).toBe("horizontal");
});

test("an unlabelled range keeps Radix's minimum and maximum names", () => {
  render(<Slider defaultValue={[10, 90]} />);

  expect(screen.getAllByRole("slider").map((thumb) => thumb.getAttribute("aria-label"))).toStrictEqual([
    "Minimum",
    "Maximum",
  ]);
});
