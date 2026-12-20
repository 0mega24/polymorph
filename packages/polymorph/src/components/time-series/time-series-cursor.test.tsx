// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { TimeSeriesCursor } from "./time-series-cursor.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const times = [1000, 2000, 3000, 4000];
const series = [
  { label: "In", values: [1, 2, null, 4] },
  { label: "Out", values: [10, 20, 30, 40] },
];

function renderCursor(dir?: "rtl") {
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
      <TimeSeriesCursor
        label="Traffic"
        times={times}
        series={series}
        domain={[0, 50]}
        format={undefined}
        locale="en"
        timeZone="UTC"
      />
    </div>,
  );
  const area = screen.getByRole("slider", { name: "Traffic" });
  // The plot is 300 px wide and starts at x = 100.
  area.getBoundingClientRect = () => new DOMRect(100, 0, 300, 100);
  return area;
}

const readout = (): string | null => document.querySelector("output")?.textContent ?? null;

function press(area: HTMLElement, key: string): void {
  act(() => {
    fireEvent.keyDown(area, { key });
  });
}

test("shows nothing until the pointer or the keyboard comes", () => {
  renderCursor();

  expect(readout()).toBeNull();
});

test("a pointer move shows the nearest point of every series", () => {
  const area = renderCursor();

  act(() => {
    fireEvent.pointerMove(area, { clientX: 100 + 300 * 0.34 });
  });

  expect(readout()).toContain("In: 2");
  expect(readout()).toContain("Out: 20");
  expect(readout()).toContain("Jan 1, 1970");
});

test("a series with no value at the point is left out", () => {
  const area = renderCursor();

  act(() => {
    fireEvent.pointerMove(area, { clientX: 100 + 300 * 0.67 });
  });

  expect(readout()).not.toContain("In:");
  expect(readout()).toContain("Out: 30");
});

test("the pointer leaving hides the readout", () => {
  const area = renderCursor();
  act(() => {
    fireEvent.pointerMove(area, { clientX: 150 });
  });
  act(() => {
    fireEvent.pointerLeave(area);
  });

  expect(readout()).toBeNull();
});

test("focus starts at the last point; the arrows, Home and End step", () => {
  const area = renderCursor();
  act(() => {
    fireEvent.focus(area);
  });

  expect(readout()).toContain("Out: 40");

  press(area, "ArrowLeft");

  expect(readout()).toContain("Out: 30");

  press(area, "Home");

  expect(readout()).toContain("Out: 10");

  press(area, "ArrowLeft");

  expect(readout()).toContain("Out: 10");

  press(area, "ArrowRight");

  expect(readout()).toContain("Out: 20");

  press(area, "End");

  expect(readout()).toContain("Out: 40");
});

test("a key with no meaning is left alone; blur hides", () => {
  const area = renderCursor();
  press(area, "a");

  expect(readout()).toBeNull();

  press(area, "ArrowRight");

  expect(readout()).toContain("Out: 40");

  act(() => {
    fireEvent.blur(area);
  });

  expect(readout()).toBeNull();
});

test("in right-to-left the arrows and the pointer swap", () => {
  const area = renderCursor("rtl");
  act(() => {
    fireEvent.focus(area);
  });
  press(area, "ArrowRight");

  expect(readout()).toContain("Out: 30");

  act(() => {
    fireEvent.pointerMove(area, { clientX: 100 + 300 * 0.99 });
  });

  expect(readout()).toContain("Out: 10");
});

test("the pointer leaving keeps the point while the slider has focus", () => {
  const area = renderCursor();
  act(() => {
    area.focus();
  });
  press(area, "Home");
  const before = readout();
  act(() => {
    fireEvent.pointerLeave(area);
  });

  expect(readout()).toBe(before);
});
