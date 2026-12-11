// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { closeGlyph } from "./builtin/close.tsx";
import { Glyph } from "./glyph.tsx";
import { IconProvider } from "./icon.tsx";

afterEach(cleanup);

function Custom(): React.ReactElement {
  return <svg data-custom="" />;
}

test("a glyph module renders its own path, and a provider set overrides it", () => {
  const { container, rerender } = render(
    <Glyph name="close" className="extra">
      {closeGlyph}
    </Glyph>,
  );

  expect(container.querySelector("svg path")?.getAttribute("d")).toBe("M18 6 6 18M6 6l12 12");
  expect(container.querySelector("svg")?.getAttribute("class")).toBe("size-[1em] shrink-0 extra");

  rerender(
    <IconProvider icons={{ close: Custom }}>
      <Glyph name="close">{closeGlyph}</Glyph>
    </IconProvider>,
  );

  expect(container.querySelectorAll("svg[data-custom]")).toHaveLength(1);
});
