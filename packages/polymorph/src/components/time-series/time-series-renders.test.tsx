// @vitest-environment happy-dom
// Commits per user action: a hover or a key press renders the cursor island and never the drawing. The two parts are
// wrapped in a Profiler (a mock of each module), so the counts show which of them React rendered.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, expect, test, vi } from "vitest";

import { renderCounter } from "../../../test/render-count.tsx";

// The mock factories use `counter` only when a part renders, after this line has run.
const counter = renderCounter();

vi.mock(import("./time-series-lines.tsx"), async (importOriginal) => {
  const real = await importOriginal();
  return {
    TimeSeriesLines: (props: Parameters<typeof real.TimeSeriesLines>[0]) => (
      <counter.Counted id="lines">
        <real.TimeSeriesLines {...props} />
      </counter.Counted>
    ),
  };
});

vi.mock(import("./time-series-cursor.tsx"), async (importOriginal) => {
  const real = await importOriginal();
  return {
    TimeSeriesCursor: (props: Parameters<typeof real.TimeSeriesCursor>[0]) => (
      <counter.Counted id="cursor">
        <real.TimeSeriesCursor {...props} />
      </counter.Counted>
    ),
  };
});

// Test files share their modules (isolate: false). Without a reset the mocks do nothing when another file loaded the
// chart first, and the files after this one would get the mocks.
const loadChart = async () => {
  const { TimeSeries } = await import("./time-series.tsx");
  return TimeSeries;
};

beforeAll(() => {
  vi.resetModules();
});

afterEach(cleanup);

afterAll(() => {
  vi.resetModules();
});

async function renderChart(): Promise<HTMLElement> {
  const TimeSeries = await loadChart();
  render(
    <TimeSeries
      label="Load"
      times={[0, 1000, 2000, 3000]}
      series={[{ label: "CPU", values: [1, 2, 3, 4] }]}
      locale="en"
    />,
  );
  const area = screen.getByRole("slider", { name: "Load" });
  area.getBoundingClientRect = () => new DOMRect(0, 0, 300, 100);
  return area;
}

test("a pointer move commits the cursor only", async () => {
  const area = await renderChart();

  const counts = await counter.after(() => {
    act(() => {
      fireEvent.pointerMove(area, { clientX: 100 });
    });
  });

  expect(counts).toStrictEqual({ cursor: 1 });
});

test("a key press commits the cursor only", async () => {
  const area = await renderChart();

  const counts = await counter.after(() => {
    act(() => {
      fireEvent.keyDown(area, { key: "ArrowLeft" });
    });
  });

  expect(counts).toStrictEqual({ cursor: 1 });
});

test("new data commits both parts once", async () => {
  const TimeSeries = await loadChart();
  const view = render(
    <TimeSeries label="Load" times={[0, 1]} series={[{ label: "CPU", values: [1, 2] }]} locale="en" />,
  );
  counter.reset();
  view.rerender(<TimeSeries label="Load" times={[0, 1]} series={[{ label: "CPU", values: [1, 3] }]} locale="en" />);

  expect(counter.counts()).toStrictEqual({ lines: 1, cursor: 1 });
});
