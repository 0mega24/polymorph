// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "./item.tsx";

afterEach(cleanup);

test("renders all parts with data-slot, variant and size", () => {
  const { container } = render(
    <ItemGroup>
      <Item variant="outline" size="sm" aria-label="Row">
        <ItemHeader>Header</ItemHeader>
        <ItemMedia variant="icon">M</ItemMedia>
        <ItemContent>
          <ItemTitle>Title</ItemTitle>
          <ItemDescription>Description</ItemDescription>
        </ItemContent>
        <ItemActions>
          <button type="button">Open</button>
        </ItemActions>
        <ItemFooter>Footer</ItemFooter>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemMedia>Avatar</ItemMedia>
        <ItemContent>Second</ItemContent>
      </Item>
    </ItemGroup>,
  );
  const item = screen.getByLabelText("Row");

  expect(item.dataset["variant"]).toBe("outline");
  expect(item.dataset["size"]).toBe("sm");
  expect(item.className).toContain("border-border");
  expect(item.className).not.toContain("@container/item");
  expect(screen.getByText("Second").parentElement?.dataset["variant"]).toBe("default");
  expect(screen.getByText("M").className).toContain("bg-muted");
  expect(screen.getByText("Avatar").dataset["variant"]).toBe("default");
  expect(screen.getByRole("separator").dataset["slot"]).toBe("item-separator");

  const slots = new Set([...container.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => el.dataset["slot"]));

  expect(slots.size).toBe(10);
});

test("actions keep their size and wrap below only when the content would get narrower than its minimum", () => {
  render(
    <Item>
      <ItemContent>Name</ItemContent>
      <ItemActions>
        <button type="button">Open</button>
      </ItemActions>
    </Item>,
  );
  const actions = screen.getByRole("button", { name: "Open" }).parentElement;

  expect(screen.getByText("Name").className).toContain("basis-32");
  expect(actions?.className).not.toContain("basis-full");
  expect(actions?.className).not.toContain("basis-auto");
});

test("asChild renders the link as the item", () => {
  render(
    <Item asChild variant="muted">
      <a href="/settings">Settings</a>
    </Item>,
  );
  const link = screen.getByRole("link", { name: "Settings" });

  expect(link.dataset["slot"]).toBe("item");
  expect(link.className).toContain("bg-muted/50");
});

test("xs is a tight row", () => {
  render(<Item size="xs" aria-label="Row" />);
  const item = screen.getByLabelText("Row");

  expect(item.dataset["size"]).toBe("xs");
  expect(item.className).toContain("gap-2 px-2 py-1");
});
