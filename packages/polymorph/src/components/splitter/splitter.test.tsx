// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Splitter } from "./splitter.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const handle = (): HTMLElement => screen.getByRole("separator", { name: "Resize folders" });
const grid = (): HTMLElement => handle().parentElement ?? document.body;

function renderSplitter(props: { dir?: "rtl"; min?: number; max?: number; defaultSize?: number } = {}) {
  const onSizeChange = vi.fn<(size: number) => void>();
  const { dir, ...rest } = props;
  if (dir) {
    // happy-dom does not inherit `dir` into computed style, a browser does.
    const original = globalThis.getComputedStyle.bind(globalThis);
    vi.spyOn(globalThis, "getComputedStyle").mockImplementation((element) => {
      const style = original(element);
      return new Proxy(style, {
        get: (target, name): unknown => (name === "direction" ? dir : Reflect.get(target, name, target)),
      });
    });
  }
  render(
    <div dir={dir}>
      <Splitter label="Resize folders" paneLabels={["Folders", "Files"]} onSizeChange={onSizeChange} {...rest}>
        <span>Folders</span>
        <span>Files</span>
      </Splitter>
    </div>,
  );
  return onSizeChange;
}

function key(name: string): void {
  act(() => {
    fireEvent.keyDown(handle(), { key: name });
  });
}

test("the handle is a named vertical separator with the size as its value", () => {
  renderSplitter({ min: 20, max: 80 });

  expect(handle().getAttribute("aria-valuenow")).toBe("50");
  expect(handle().getAttribute("aria-valuemin")).toBe("20");
  expect(handle().getAttribute("aria-valuemax")).toBe("80");
  expect(handle().getAttribute("aria-orientation")).toBe("vertical");
  expect(handle().tabIndex).toBe(0);
});

test("aria-controls names the start pane", () => {
  renderSplitter();

  const start = screen.getByText("Folders").parentElement;

  expect(start?.id).toBe(handle().getAttribute("aria-controls"));
  expect(start?.dataset["slot"]).toBe("splitter-pane");
});

test("each pane is a named region that takes focus, so keyboards can scroll it", () => {
  renderSplitter();

  const panes = ["Folders", "Files"].map((name) => screen.getByRole("region", { name }));

  expect(panes.map((pane) => pane.tabIndex)).toStrictEqual([0, 0]);
});

test("the --split style follows the size", () => {
  renderSplitter({ defaultSize: 30 });

  expect(grid().style.getPropertyValue("--split")).toBe("30%");

  key("ArrowRight");

  expect(grid().style.getPropertyValue("--split")).toBe("35%");
});

test("arrows step by 5 and clamp at the limits, with no call at a limit", () => {
  const onSizeChange = renderSplitter({ defaultSize: 85, max: 90 });

  key("ArrowRight");
  key("ArrowRight");

  expect(onSizeChange.mock.calls).toStrictEqual([[90]]);

  key("ArrowLeft");

  expect(onSizeChange).toHaveBeenLastCalledWith(85);
});

test("home goes to min and End to max", () => {
  const onSizeChange = renderSplitter({ min: 20, max: 70 });

  key("Home");
  key("End");

  expect(onSizeChange.mock.calls).toStrictEqual([[20], [70]]);
});

test("rtl swaps the arrows", () => {
  const onSizeChange = renderSplitter({ dir: "rtl" });

  key("ArrowLeft");

  expect(onSizeChange).toHaveBeenLastCalledWith(55);

  key("ArrowRight");

  expect(onSizeChange).toHaveBeenLastCalledWith(50);
});

function drag(clientX: number): void {
  const element = handle();
  vi.spyOn(element, "setPointerCapture").mockReturnValue();
  element.hasPointerCapture = () => true;
  grid().getBoundingClientRect = () => new DOMRect(100, 0, 400, 100);
  act(() => {
    fireEvent.pointerDown(element, { pointerId: 1 });
    fireEvent.pointerMove(element, { pointerId: 1, clientX });
  });
}

test("a drag sets the size from the pointer position, rounded and clamped", () => {
  const onSizeChange = renderSplitter();

  drag(233);

  expect(onSizeChange).toHaveBeenLastCalledWith(33);

  drag(1000);

  expect(onSizeChange).toHaveBeenLastCalledWith(90);
});

test("a drag in RTL measures from the right edge", () => {
  const onSizeChange = renderSplitter({ dir: "rtl" });

  drag(400);

  expect(onSizeChange).toHaveBeenLastCalledWith(25);
});

test("pointer moves without capture change nothing", () => {
  const onSizeChange = renderSplitter();

  act(() => {
    fireEvent.pointerMove(handle(), { clientX: 200 });
  });

  expect(onSizeChange).not.toHaveBeenCalled();
});
