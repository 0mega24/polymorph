// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { PolymorphProvider } from "../../provider/provider.tsx";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card.tsx";

afterEach(cleanup);

function Example({ className }: { className?: string }) {
  return (
    <Card className={className} aria-label="Plan">
      <CardHeader>
        <CardTitle>Pro plan</CardTitle>
        <CardDescription>Billed monthly</CardDescription>
        <CardAction>
          <button type="button">Edit</button>
        </CardAction>
      </CardHeader>
      <CardContent>Body</CardContent>
      <CardFooter>
        <button type="button">Upgrade</button>
      </CardFooter>
    </Card>
  );
}

test("renders every part with its data-slot", () => {
  const { container } = render(<Example />);
  const slots = [...container.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => el.dataset["slot"]);

  expect(slots).toStrictEqual([
    "card",
    "card-header",
    "card-title",
    "card-description",
    "card-action",
    "card-content",
    "card-footer",
  ]);
  expect(screen.getByText("Pro plan").className).toContain("font-semibold");
  expect(screen.getByRole("button", { name: "Upgrade" }).parentElement?.className).toContain("flex-wrap");
});

test("the card is a container and className wins conflicts", () => {
  render(<Example className="rounded-none" />);
  const card = screen.getByLabelText("Plan");

  expect(card.className).toContain("@container/card");
  expect(card.className).toContain("rounded-none");
  expect(card.className).not.toContain("rounded-xl");
});

test("provider defaults reach card parts", () => {
  render(
    <PolymorphProvider components={{ CardTitle: { className: "text-2xl" } }}>
      <Example />
    </PolymorphProvider>,
  );

  expect(screen.getByText("Pro plan").className).toContain("text-2xl");
});

test("renders on the server", () => {
  expect(renderToString(<Example />)).toContain('data-slot="card-footer"');
});

test("variants: shot frames with a hairline, featured outlines at the preset's offset", () => {
  const { rerender } = render(<Card data-testid="card" />);

  expect(screen.getByTestId("card").dataset["variant"]).toBe("default");
  expect(screen.getByTestId("card").className).toContain("shadow-card");

  rerender(<Card variant="shot" data-testid="card" />);

  expect(screen.getByTestId("card").dataset["variant"]).toBe("shot");
  expect(screen.getByTestId("card").className).toContain("overflow-hidden");
  expect(screen.getByTestId("card").className).toContain("py-0");

  rerender(<Card variant="featured" data-testid="card" />);

  expect(screen.getByTestId("card").className).toContain("outline-offset-(--pm-feature-offset,0.625rem)");
});
