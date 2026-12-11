// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { useMediaQuery } from "./use-media-query.ts";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** A matchMedia stand-in whose result can be flipped, notifying listeners like a real MediaQueryList. */
function stubMatchMedia(initial: boolean) {
  const state = { matches: initial };
  const listeners = new Set<() => void>();
  vi.stubGlobal("matchMedia", (media: string) => ({
    media,
    get matches() {
      return state.matches;
    },
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
  }));
  return {
    listeners,
    set(matches: boolean) {
      state.matches = matches;
      for (const listener of listeners) {
        listener();
      }
    },
  };
}

test("follows the media query as it changes", () => {
  const media = stubMatchMedia(false);
  const { result, unmount } = renderHook(() => useMediaQuery("(pointer: coarse)"));

  expect(result.current).toBe(false);

  act(() => {
    media.set(true);
  });

  expect(result.current).toBe(true);

  unmount();

  expect(media.listeners.size).toBe(0);
});

function Probe() {
  return String(useMediaQuery("(min-width: 1px)"));
}

test("is false on the server", () => {
  stubMatchMedia(true);

  expect(renderToString(createElement(Probe))).toBe("false");
});
