// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PolymorphProvider } from "../../provider/provider.tsx";
import { AspectRatio } from "./aspect-ratio.tsx";

afterEach(cleanup);

test("keeps content at the given ratio", () => {
  render(
    <AspectRatio ratio={16 / 9} data-testid="ratio">
      <img src="data:," alt="Landscape" />
    </AspectRatio>,
  );
  const el = screen.getByTestId("ratio");

  expect(el.dataset["slot"]).toBe("aspect-ratio");
  // The wrapper reserves the height with CSS aspect-ratio; the content fills it.
  expect(el.parentElement?.style.aspectRatio).toBe(`${16 / 9} / 1`);
  expect(el.style.position).toBe("absolute");

  screen.getByRole("img", { name: "Landscape" });
});

test("takes app-wide defaults from the provider", () => {
  render(
    <PolymorphProvider components={{ AspectRatio: { className: "rounded-lg" } }}>
      <AspectRatio data-testid="ratio" className="bg-muted" />
    </PolymorphProvider>,
  );

  expect(screen.getByTestId("ratio").className).toBe("rounded-lg bg-muted");
});
