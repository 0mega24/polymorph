// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Icon } from "../../icons/icon.tsx";
import { Alert, AlertDescription, AlertTitle } from "./alert.tsx";

afterEach(cleanup);

test("is announced as an alert with title and description", () => {
  render(
    <Alert>
      <Icon name="info" />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>Something changed.</AlertDescription>
    </Alert>,
  );
  const alert = screen.getByRole("alert");

  expect(alert.dataset["slot"]).toBe("alert");
  expect(alert.className).toContain("bg-card");
  expect(alert.className).toContain("has-[>svg]:grid-cols-[calc(var(--spacing)*4)_minmax(0,1fr)]");
  expect(screen.getByText("Heads up").dataset["slot"]).toBe("alert-title");
  expect(screen.getByText("Something changed.").className).toContain("text-muted-foreground");
});

test("destructive variant uses the destructive colour", () => {
  render(
    <Alert variant="destructive">
      <AlertTitle>Failed</AlertTitle>
    </Alert>,
  );

  expect(screen.getByRole("alert").className).toContain("text-destructive");
});
