// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "./table.tsx";

afterEach(cleanup);

function Example({ sticky = false }: { sticky?: boolean }) {
  return (
    <Table scrollLabel="Invoices, scrolls sideways" stickyFirstColumn={sticky} className="min-w-max">
      <TableCaption>Invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell>INV001</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

test("renders a native table inside a focusable scroll container", () => {
  const { container } = render(<Example />);
  const table = screen.getByRole("table", { name: "Invoices" });

  expect(table.className).toContain("min-w-max");

  const scroller = table.parentElement;

  expect(scroller?.dataset["slot"]).toBe("table-container");
  expect(scroller?.tabIndex).toBe(0);
  expect(scroller?.className).toContain("overflow-x-auto");
  expect(scroller?.dataset["stickyFirstColumn"]).toBeUndefined();
  expect(screen.getAllByRole("columnheader")).toHaveLength(2);

  const slots = new Set([...container.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => el.dataset["slot"]));

  expect(slots.size).toBe(9);
});

test("rows are taller on touch screens", () => {
  render(<Example />);

  expect(screen.getByText("INV001").className).toContain("pointer-coarse:py-3");
  expect(screen.getByRole("columnheader", { name: "Invoice" }).className).toContain("pointer-coarse:h-12");
});

test("stickyFirstColumn pins the first cell of every row", () => {
  render(<Example sticky />);
  const scroller = screen.getByRole("table").parentElement;

  expect(scroller?.dataset["stickyFirstColumn"]).toBe("");
  expect(scroller?.className).toContain("[&_:is(th,td):first-child]:sticky");
});

test("the scroll container is a region named by scrollLabel", () => {
  render(<Example />);
  const region = screen.getByRole("region", { name: "Invoices, scrolls sideways" });

  expect(region.dataset["slot"]).toBe("table-container");
});

test("size sm tightens the header and the cells; md leaves them as they are", () => {
  const { rerender } = render(
    <Table scrollLabel="Compact" size="sm">
      <TableBody />
    </Table>,
  );
  const table = screen.getByRole("table");

  expect(table.className).toContain("[&_td]:py-1");
  expect(table.className).toContain("[&_th]:h-8");

  rerender(
    <Table scrollLabel="Compact">
      <TableBody />
    </Table>,
  );

  expect(screen.getByRole("table").className).not.toContain("[&_td]:py-1");
});
