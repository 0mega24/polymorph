// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Section, SectionRail } from "./section.tsx";

afterEach(cleanup);

test("tone picks the surface; padding uses the section space", () => {
  render(
    <>
      <Section data-testid="plain">a</Section>
      <Section data-testid="alt" tone="alt">
        b
      </Section>
      <Section data-testid="band" tone="band">
        c
      </Section>
    </>,
  );

  expect(screen.getByTestId("plain").dataset["tone"]).toBe("default");
  expect(screen.getByTestId("plain").className).toContain("py-section");
  expect(screen.getByTestId("alt").className).toContain("bg-alt");
  expect(screen.getByTestId("band").className).toContain("bg-band");
  expect(screen.getByTestId("band").dataset["slot"]).toBe("section");
});

test("the rail renders a label column beside the content", () => {
  render(
    <SectionRail label="01 · Principles" data-testid="rail">
      Body
    </SectionRail>,
  );
  const rail = screen.getByTestId("rail");

  expect(rail.dataset["slot"]).toBe("section-rail");
  expect(screen.getByText("01 · Principles").className).toContain("w-rail");
  expect(screen.getByText("Body").dataset["slot"]).toBe("section-rail-content");
});

test("alt and band re-point the button colours so default buttons stay visible", () => {
  render(
    <>
      <Section data-testid="alt" tone="alt">
        a
      </Section>
      <Section data-testid="band" tone="band">
        b
      </Section>
    </>,
  );

  expect(screen.getByTestId("alt").className).toContain("[--pm-button:var(--pm-alt-button)]");
  expect(screen.getByTestId("band").className).toContain("[--pm-button:var(--band-foreground,var(--background))]");
});
