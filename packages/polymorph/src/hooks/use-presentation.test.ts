// @vitest-environment happy-dom
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { MODAL_QUERY, usePresentation } from "./use-presentation.ts";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function stubMatchMedia(matches: boolean) {
  const queries: string[] = [];
  vi.stubGlobal("matchMedia", (media: string) => {
    queries.push(media);
    return { media, matches, addEventListener: vi.fn<() => void>(), removeEventListener: vi.fn<() => void>() };
  });
  return queries;
}

test("auto is a modal on an expanded viewport with a fine pointer", () => {
  const queries = stubMatchMedia(true);

  expect(renderHook(() => usePresentation("auto")).result.current).toBe("modal");
  expect(queries).toContain(MODAL_QUERY);
  expect(MODAL_QUERY).toBe("(min-width: 52.5rem) and (pointer: fine)");
});

test("auto is a sheet otherwise", () => {
  stubMatchMedia(false);

  expect(renderHook(() => usePresentation("auto")).result.current).toBe("sheet");
});

test("an explicit presentation wins over the viewport", () => {
  stubMatchMedia(true);

  expect(renderHook(() => usePresentation("sheet")).result.current).toBe("sheet");

  stubMatchMedia(false);

  expect(renderHook(() => usePresentation("modal")).result.current).toBe("modal");
});
