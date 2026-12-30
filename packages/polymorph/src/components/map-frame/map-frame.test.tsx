// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Layer } from "leaflet";
import { Activity } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { MapFrame, MapFrameOverlay } from "./map-frame.tsx";

afterEach(cleanup);

const BASE = {
  label: "Rain radar",
  center: [52.5, 13.4],
  zoom: 6,
  unlockLabel: "Unlock to pan",
  lockLabel: "Lock map",
} as const;

/** The map element, once Leaflet has taken it over. */
async function mapElement(container: HTMLElement): Promise<HTMLElement> {
  const element = container.querySelector<HTMLElement>("[data-slot='map-frame-map']");
  if (!element) {
    throw new Error("no map element");
  }
  await waitFor(() => {
    expect(element.classList.contains("leaflet-container")).toBe(true);
  });
  return element;
}

/** A bare layer that counts its onAdd and onRemove calls (a plain counter: the mock-count lint rules conflict). */
async function makeLayer(): Promise<{ layer: Layer; adds: () => number; removes: () => number }> {
  const { Layer: LeafletLayer } = await import("leaflet");
  const layer = new LeafletLayer();
  let adds = 0;
  let removes = 0;
  layer.onAdd = () => {
    adds += 1;
    return layer;
  };
  layer.onRemove = () => {
    removes += 1;
    return layer;
  };
  return { layer, adds: () => adds, removes: () => removes };
}

test("is a named region with the lock button as first focus stop", async () => {
  const { container } = render(<MapFrame {...BASE} layers={[]} />);
  const first = container.querySelector<HTMLElement>("button, [tabindex='0']");
  await mapElement(container);

  expect(screen.getByRole("region", { name: "Rain radar" })).toBe(container.firstElementChild);
  expect(first?.textContent).toBe("Unlock to pan");
});

test("the lock button flips its text and unlocks the map handlers", async () => {
  const { container } = render(<MapFrame {...BASE} layers={[]} />);
  const element = await mapElement(container);

  expect(element.getAttribute("tabindex")).toBe("-1");
  expect(element.classList.contains("leaflet-grab")).toBe(false);
  expect(element.classList.contains("leaflet-touch-zoom")).toBe(true);

  fireEvent.click(screen.getByRole("button", { name: "Unlock to pan" }));

  await waitFor(() => {
    expect(element.classList.contains("leaflet-grab")).toBe(true);
  });

  expect(screen.getByRole("button", { name: "Lock map" })).not.toBeNull();

  expect(element.getAttribute("tabindex")).toBe("0");

  fireEvent.click(screen.getByRole("button", { name: "Lock map" }));

  await waitFor(() => {
    expect(element.classList.contains("leaflet-grab")).toBe(false);
  });

  expect(element.getAttribute("tabindex")).toBe("-1");
});

test("layers are added, kept and removed by identity", async () => {
  const [one, two] = [await makeLayer(), await makeLayer()];
  const { container, rerender } = render(<MapFrame {...BASE} layers={[one.layer]} />);
  await mapElement(container);
  await waitFor(() => {
    expect(one.adds()).toBe(1);
  });

  rerender(<MapFrame {...BASE} layers={[one.layer, two.layer]} />);
  await waitFor(() => {
    expect(two.adds()).toBe(1);
  });

  expect(one.adds()).toBe(1);

  rerender(<MapFrame {...BASE} layers={[two.layer]} />);
  await waitFor(() => {
    expect(one.removes()).toBe(1);
  });

  expect(two.removes()).toBe(0);
});

test("the here label is visible text, not HTML", async () => {
  const here = { position: [52.5, 13.4], label: "<b>Home</b>" } as const;
  const { container } = render(<MapFrame {...BASE} layers={[]} here={here} />);
  await mapElement(container);
  await waitFor(() => {
    expect(container.querySelector(".leaflet-marker-icon")).not.toBeNull();
  });
  const icon = container.querySelector(".leaflet-marker-icon");

  expect(icon?.textContent).toContain("<b>Home</b>");
  expect(icon?.querySelector("b")).toBeNull();
  expect(icon?.getAttribute("role")).toBeNull();
  expect(icon?.getAttribute("tabindex")).toBeNull();
});

test("unmount before the import resolves creates no map", async () => {
  const { container, unmount } = render(<MapFrame {...BASE} layers={[]} />);
  const element = container.querySelector<HTMLElement>("[data-slot='map-frame-map']");
  unmount();
  await vi.dynamicImportSettled();

  expect(element?.classList.contains("leaflet-container")).toBe(false);
});

test("an overlay sits in its corner", () => {
  render(<MapFrameOverlay corner="top-end">Data as of 21:40</MapFrameOverlay>);
  const overlay = screen.getByText("Data as of 21:40");

  expect(overlay.dataset["slot"]).toBe("map-frame-overlay");
  expect(overlay.className).toContain("top-2");
});

test("layers come back when the map is hidden and shown again", async () => {
  const one = await makeLayer();
  const { container, rerender } = render(
    <Activity mode="visible">
      <MapFrame {...BASE} layers={[one.layer]} />
    </Activity>,
  );
  await mapElement(container);
  await waitFor(() => {
    expect(one.adds()).toBe(1);
  });

  rerender(
    <Activity mode="hidden">
      <MapFrame {...BASE} layers={[one.layer]} />
    </Activity>,
  );
  rerender(
    <Activity mode="visible">
      <MapFrame {...BASE} layers={[one.layer]} />
    </Activity>,
  );
  await waitFor(() => {
    expect(one.adds()).toBe(2);
  });
});

test("the lock button does not submit a form", async () => {
  let submitted = false;
  const { container } = render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submitted = true;
      }}
    >
      <MapFrame {...BASE} layers={[]} />
    </form>,
  );
  await mapElement(container);
  fireEvent.click(screen.getByRole("button", { name: "Unlock to pan" }));

  expect(submitted).toBe(false);
});

test("a change of the box size makes the map measure itself again", async () => {
  const observers: (() => void)[] = [];
  vi.stubGlobal(
    "ResizeObserver",
    class {
      public observe = vi.fn<() => void>();
      public disconnect = vi.fn<() => void>();
      public constructor(onResize: () => void) {
        observers.push(onResize);
      }
    },
  );
  const { Map: LeafletMap } = await import("leaflet");
  const measure = vi.spyOn(LeafletMap.prototype, "invalidateSize");
  const { container } = render(<MapFrame {...BASE} layers={[]} />);
  await mapElement(container);
  measure.mockClear();
  observers[0]?.();

  expect(measure).toHaveBeenCalledTimes(1);

  measure.mockRestore();
});
