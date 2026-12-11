// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar.tsx";

afterEach(cleanup);

test("shows the fallback until the image has loaded", () => {
  const { container } = render(
    <Avatar className="size-12">
      <AvatarImage src="/missing.png" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>,
  );
  const root = container.querySelector('[data-slot="avatar"]');

  expect(root?.className).toContain("size-12");
  expect(root?.className).not.toContain("size-8");
  expect(screen.getByText("AL").dataset["slot"]).toBe("avatar-fallback");
  expect(screen.queryByRole("img")).toBeNull();
});
