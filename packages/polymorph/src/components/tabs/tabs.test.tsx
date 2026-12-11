// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.tsx";

afterEach(cleanup);

function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account panel</TabsContent>
      <TabsContent value="password">Password panel</TabsContent>
      <TabsContent value="billing">Billing panel</TabsContent>
    </Tabs>
  );
}

test("shows the default tab's panel", () => {
  render(<Example />);

  expect(screen.getByRole("tab", { name: "Account" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel").textContent).toBe("Account panel");
  expect(screen.getByRole("tablist").className).toContain("overflow-x-auto");
  expect(screen.getByRole("tab", { name: "Account" }).className).toContain("pointer-coarse:min-h-11");
});

test("selecting a tab with the pointer switches the panel", () => {
  render(<Example />);
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Password" }), { button: 0 });

  expect(screen.getByRole("tab", { name: "Password" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("tabpanel").textContent).toBe("Password panel");
});

test("arrow keys move between tabs, skip disabled ones and wrap", async () => {
  render(<Example />);
  const account = screen.getByRole("tab", { name: "Account" });
  const password = screen.getByRole("tab", { name: "Password" });
  act(() => {
    account.focus();
  });
  fireEvent.keyDown(account, { key: "ArrowRight" });
  // Radix moves roving focus on the next tick.
  await waitFor(() => {
    expect(document.activeElement).toBe(password);
  });

  expect(password.getAttribute("aria-selected")).toBe("true");

  fireEvent.keyDown(password, { key: "ArrowRight" });
  await waitFor(() => {
    expect(document.activeElement).toBe(account);
  });
  fireEvent.keyDown(account, { key: "End" });
  await waitFor(() => {
    expect(document.activeElement).toBe(password);
  });
});
