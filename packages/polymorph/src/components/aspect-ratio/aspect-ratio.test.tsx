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
  // Radix reserves the height with padding on a wrapper: 9/16 = 56.25%.
  expect(el.parentElement?.style.paddingBottom).toBe("56.25%");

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
