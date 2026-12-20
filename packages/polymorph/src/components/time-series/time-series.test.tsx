// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { TimeSeries } from "./time-series.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const END = Date.UTC(2026, 11, 12, 9, 0);
const MINUTE = 60_000;
const times = [0, 1, 2, 3, 4].map((step) => END - (4 - step) * 15 * MINUTE);
const cpu = { label: "CPU", values: [0.1, 0.4, null, 0.9, 0.5] };
const memory = { label: "Memory", values: [0.3, 0.3, 0.35, 0.4, 0.42] };

function chart(props: Partial<Parameters<typeof TimeSeries>[0]> = {}) {
  return render(
    <TimeSeries
      label="Host load"
      times={times}
      series={[cpu, memory]}
      domain={[0, 1]}
      format={{ style: "percent" }}
      locale="en"
      timeZone="UTC"
      {...props}
    />,
  );
}

test("draws one path per series and labels the line end with the latest value", () => {
  const { container } = chart();

  expect(container.querySelectorAll('[data-slot="time-series-line"]')).toHaveLength(2);

  const labels = [...container.querySelectorAll('[data-slot="time-series-end-label"]')].map((node) => node.textContent);

  expect(labels).toStrictEqual(["CPU50%", "Memory42%"]);
});

test("colours cycle through the five chart colours", () => {
  const many = Array.from({ length: 6 }, (_, index) => ({
    label: `S${index}`,
    values: [index, index, index, index, 1],
  }));
  const { container } = render(<TimeSeries label="Many" times={times} series={many} locale="en" />);
  const lines = [...container.querySelectorAll('[data-slot="time-series-line"]')];

  expect(lines[0]?.getAttribute("class")).toContain("stroke-chart-1");
  expect(lines[4]?.getAttribute("class")).toContain("stroke-chart-5");
  expect(lines[5]?.getAttribute("class")).toContain("stroke-chart-1");
});

test("a threshold draws a hairline with its value and a clipped signal copy of each series", () => {
  const { container } = chart({ threshold: 0.8 });

  expect(container.querySelector('[data-slot="time-series-threshold"]')?.textContent).toBe("80%");
  expect(container.querySelector("line")).not.toBeNull();

  const signal = container.querySelectorAll('[data-slot="time-series-line-signal"]');

  expect(signal).toHaveLength(2);

  const clip = container.querySelector("clipPath")?.id;

  expect(clip).toMatch(/\S/u);
  expect(signal[0]?.getAttribute("clip-path")).toBe(`url(#${clip})`);
});

test("without a threshold there is no hairline and no signal copy", () => {
  const { container } = chart();

  expect(container.querySelector("clipPath")).toBeNull();
  expect(container.querySelector('[data-slot="time-series-line-signal"]')).toBeNull();
});

test("the summary holds the label, range and latest value of each series, and the time range", () => {
  const { container } = chart();
  const summary = container.querySelector('[data-slot="time-series-summary"]');

  expect(summary?.className).toContain("sr-only");

  const items = [...container.querySelectorAll('[data-slot="time-series-summary"] li')].map((node) => node.textContent);

  expect(items[0]).toMatch(/^CPU, 10%\s*[–-]\s*90%, 50%$/u);
  expect(items[1]).toMatch(/^Memory, 30%\s*[–-]\s*42%, 42%$/u);
  expect(summary?.querySelector("p")?.textContent).toContain("8:00");
});

test("the drawing and its text are hidden from assistive tech, so only the summary speaks", () => {
  const { container } = chart({ threshold: 0.8 });
  const visual = ["lines", "y-axis", "x-axis", "end-labels", "threshold"].map((slot) =>
    container.querySelector(`[data-slot="time-series-${slot}"]`)?.getAttribute("aria-hidden"),
  );

  expect(visual).toStrictEqual(["true", "true", "true", "true", "true"]);
  expect(container.querySelector("figure")?.getAttribute("aria-label")).toBe("Host load");
});

test("the axis shows the maximum and minimum, and ages back from the last time", () => {
  const { container } = chart();

  expect(container.querySelector('[data-slot="time-series-y-axis"]')?.textContent).toBe("100%0%");

  const ticks = [...container.querySelectorAll('[data-slot="time-series-tick"]')].map((node) => node.textContent);

  expect(ticks.at(-1)).toBe("now");
  expect(ticks).toHaveLength(5);

  const ticksInDom = [...container.querySelectorAll('[data-slot="time-series-tick"]')];

  expect(ticksInDom.map((node) => node.className.includes("hidden"))).toStrictEqual([false, true, false, true, false]);
});

test("renders on the server, the same for the same props", () => {
  const props = { label: "Host load", times, series: [cpu], locale: "en", timeZone: "UTC" };
  const first = renderToString(<TimeSeries {...props} />);

  expect(first).toContain("<path");
  expect(renderToString(<TimeSeries {...props} />)).toBe(first);
});

test("empty times render the frame without a line", () => {
  const { container } = chart({ times: [], series: [{ label: "CPU", values: [] }] });

  expect(container.querySelector("figure")).not.toBeNull();
  expect(container.querySelector('[data-slot="time-series-line"]')).toBeNull();
  expect(container.querySelector('[data-slot="time-series-end-label"]')).toBeNull();
  expect(container.querySelector('[data-slot="time-series-tick"]')).toBeNull();
});

test("a series with no values has no line and no label", () => {
  const { container } = chart({ series: [cpu, { label: "Gone", values: [null, null, null, null, null] }] });

  expect(container.querySelectorAll('[data-slot="time-series-line"]')).toHaveLength(1);
  expect(container.querySelectorAll('[data-slot="time-series-end-label"]')).toHaveLength(1);
});

test("a long label is cut with an ellipsis and keeps its full text in title", () => {
  const { container } = chart({ series: [{ label: "Network received bytes per second", values: [1, 2, 3, 4, 5] }] });
  const label = container.querySelector('[data-slot="time-series-end-label"]');

  expect(label?.getAttribute("title")).toContain("Network received bytes per second");
});

test("two series with the same label both draw and label, with no key warning", () => {
  const error = vi.spyOn(console, "error");
  const { container } = chart({ series: [cpu, { ...memory, label: "CPU" }] });

  expect(error).not.toHaveBeenCalled();

  expect(container.querySelectorAll('[data-slot="time-series-line"]')).toHaveLength(2);
  expect(container.querySelectorAll('[data-slot="time-series-end-label"]')).toHaveLength(2);
});

test("a threshold outside a fixed domain draws no hairline and no signal copy", () => {
  const { container } = chart({ threshold: 1.5 });

  expect(container.querySelector('[data-slot="time-series-threshold"]')).toBeNull();
  expect(container.querySelector('[data-slot="time-series-line-signal"]')).toBeNull();
});

test("a NaN value renders as a gap and the summary still reads", () => {
  const { container } = chart({ series: [{ label: "CPU", values: [0.1, Number.NaN, 0.3, 0.4, 0.5] }] });

  expect(container.querySelector('[data-slot="time-series-line"]')?.getAttribute("d")).not.toContain("NaN");
  expect(container.querySelector('[data-slot="time-series-summary"] li')?.textContent).toMatch(
    /^CPU, 10%\s?–\s?50%, 50%$/u,
  );
});

test("a series with one value reads that value, not an approximate range", () => {
  const { container } = chart({ series: [{ label: "CPU", values: [null, null, null, null, 0.5] }] });

  expect(container.querySelector('[data-slot="time-series-summary"] li')?.textContent).toBe("CPU, 50%, 50%");
});

test("two charts on one page each clip with their own id", () => {
  const { container } = render(
    <>
      <TimeSeries label="A" times={times} series={[cpu]} domain={[0, 1]} threshold={0.5} locale="en" timeZone="UTC" />
      <TimeSeries label="B" times={times} series={[cpu]} domain={[0, 1]} threshold={0.5} locale="en" timeZone="UTC" />
    </>,
  );
  const ids = [...container.querySelectorAll("clipPath")].map((clip) => clip.id);

  expect(new Set(ids).size).toBe(2);
});
