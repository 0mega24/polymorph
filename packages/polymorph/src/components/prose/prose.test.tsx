// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Prose, PullQuote, Sidenote } from "./prose.tsx";

afterEach(cleanup);

test("prose limits the measure and holds a sidenote", () => {
  render(
    <Prose data-testid="prose">
      <p>Text</p>
      <Sidenote>Aside</Sidenote>
    </Prose>,
  );

  expect(screen.getByTestId("prose").dataset["slot"]).toBe("prose");
  expect(screen.getByTestId("prose").className).toContain("max-w-[68ch]");
  expect(screen.getByText("Aside").tagName).toBe("ASIDE");
  expect(screen.getByText("Aside").dataset["slot"]).toBe("sidenote");
});

test("a pull quote shows its cite only when given", () => {
  const { rerender } = render(<PullQuote data-testid="quote">Words</PullQuote>);

  expect(screen.getByTestId("quote").dataset["slot"]).toBe("pull-quote");
  expect(screen.queryByText("Ada")).toBeNull();

  rerender(<PullQuote cite="Ada">Words</PullQuote>);

  expect(screen.getByText("Ada").tagName).toBe("FOOTER");
});

test("the sidenote border is the primary colour and a quote uses the heading type", () => {
  render(
    <>
      <Sidenote>Aside</Sidenote>
      <PullQuote data-testid="quote">Words</PullQuote>
    </>,
  );

  expect(screen.getByText("Aside").className).toContain("border-primary");
  expect(screen.getByTestId("quote").className).toContain("heading-type");
});

test("the cite can be any node", () => {
  render(<PullQuote cite={<b data-testid="who">Ada, engineer</b>}>Words</PullQuote>);

  expect(screen.getByTestId("who").parentElement?.dataset["slot"]).toBe("pull-quote-cite");
});
