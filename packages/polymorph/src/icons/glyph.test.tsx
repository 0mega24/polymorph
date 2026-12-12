// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PolymorphProvider } from "../provider/provider.tsx";
import { setIcons } from "./app-icons.ts";
import { closeGlyph } from "./builtin/close.tsx";
import { ContextGlyph } from "./context-glyph.tsx";
import { Glyph } from "./glyph.tsx";
import { IconProvider } from "./icon.tsx";
import { NO_ICONS } from "./names.ts";

afterEach(() => {
  cleanup();
  setIcons(NO_ICONS);
});

function Custom(): React.ReactElement {
  return <svg data-custom="" />;
}

test("a glyph module renders its own path, and a provider set overrides the context glyph", () => {
  const { container, rerender } = render(
    <Glyph name="close" className="extra">
      {closeGlyph}
    </Glyph>,
  );

  expect(container.querySelector("svg path")?.getAttribute("d")).toBe("M18 6 6 18M6 6l12 12");
  expect(container.querySelector("svg")?.getAttribute("class")).toBe("size-[1em] shrink-0 extra");

  rerender(
    <IconProvider icons={{ close: Custom }}>
      <ContextGlyph name="close">{closeGlyph}</ContextGlyph>
    </IconProvider>,
  );

  expect(container.querySelectorAll("svg[data-custom]")).toHaveLength(1);
});

test("the app-wide set reaches both glyphs without a provider", () => {
  setIcons({ close: Custom });
  const { container } = render(
    <>
      <Glyph name="close">{closeGlyph}</Glyph>
      <ContextGlyph name="close">{closeGlyph}</ContextGlyph>
    </>,
  );

  expect(container.querySelectorAll("svg[data-custom]")).toHaveLength(2);
});

test("the root provider's icons reach the server-safe glyph, a nested provider's do not", () => {
  const { container } = render(
    <PolymorphProvider icons={{ close: Custom }}>
      <PolymorphProvider icons={{}}>
        <Glyph name="close">{closeGlyph}</Glyph>
      </PolymorphProvider>
    </PolymorphProvider>,
  );

  expect(container.querySelectorAll("svg[data-custom]")).toHaveLength(1);
});
