// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible.tsx";

afterEach(cleanup);

test("the trigger toggles the content", () => {
  render(
    <Collapsible>
      <CollapsibleTrigger>More</CollapsibleTrigger>
      <CollapsibleContent>Details</CollapsibleContent>
    </Collapsible>,
  );
  const trigger = screen.getByRole("button", { name: "More" });

  expect(trigger.dataset["slot"]).toBe("collapsible-trigger");
  expect(screen.queryByText("Details")).toBeNull();

  fireEvent.click(trigger);

  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("Details").dataset["slot"]).toBe("collapsible-content");

  fireEvent.click(trigger);

  expect(screen.queryByText("Details")).toBeNull();
});
