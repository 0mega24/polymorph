// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { TableSelectCell } from "./table-select.tsx";
import { TableSortHead } from "./table-sort.tsx";
import { Table, TableBody, TableHeader, TableRow } from "./table.tsx";

afterEach(cleanup);

const hrefs = { ascending: "?sort=name", descending: "?sort=-name" };
const labels = { ascending: "Sort by name, A to Z", descending: "Sort by name, Z to A" };

function Example({ sort }: { sort?: "ascending" | "descending" }) {
  return (
    <Table scrollLabel="People" stickyHeader>
      <TableHeader>
        <TableRow>
          <TableSelectCell head aria-label="Select all" checked="indeterminate" />
          <TableSortHead sort={sort} hrefs={hrefs} labels={labels}>
            Name
          </TableSortHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableSelectCell aria-label="Select Ada" checked />
          <td>Ada</td>
        </TableRow>
      </TableBody>
    </Table>
  );
}

test("the sorted column has aria-sort and marks the link of its direction", () => {
  render(<Example sort="descending" />);
  const head = screen.getByRole("columnheader", { name: /Name/u });

  expect(head.getAttribute("aria-sort")).toBe("descending");
  expect(head.dataset["slot"]).toBe("table-sort-head");
  expect(screen.getByRole("link", { name: labels.descending }).getAttribute("aria-current")).toBe("true");
  expect(screen.getByRole("link", { name: labels.ascending }).hasAttribute("aria-current")).toBe(false);
});

test("each direction is a link, so sorting works without client state", () => {
  render(<Example />);

  expect(screen.getByRole("link", { name: labels.ascending }).getAttribute("href")).toBe(hrefs.ascending);
  expect(screen.getByRole("link", { name: labels.descending }).getAttribute("href")).toBe(hrefs.descending);
  expect(screen.getByRole("columnheader", { name: /Name/u }).hasAttribute("aria-sort")).toBe(false);
});

test("a selection cell holds a named checkbox; the head form is a column header", () => {
  render(<Example />);
  const all = screen.getByRole("checkbox", { name: "Select all" });

  expect(all.closest("th")?.dataset["slot"]).toBe("table-select-cell");
  expect(all.getAttribute("aria-checked")).toBe("mixed");
  expect(screen.getByRole("checkbox", { name: "Select Ada" }).closest("td")?.dataset["slot"]).toBe("table-select-cell");
});

test("the app keeps the selection: a click reports the new state", () => {
  const onCheckedChange = vi.fn<(checked: boolean | "indeterminate") => void>();
  render(
    <table>
      <tbody>
        <tr>
          <TableSelectCell aria-label="Select Ada" checked={false} onCheckedChange={onCheckedChange} />
        </tr>
      </tbody>
    </table>,
  );

  fireEvent.click(screen.getByRole("checkbox", { name: "Select Ada" }));

  expect(onCheckedChange).toHaveBeenCalledWith(true);
});

test("stickyHeader keeps the header row in view while the rows scroll", () => {
  render(<Example />);
  const scroller = screen.getByRole("table").parentElement;

  expect(scroller?.className).toContain("[&_thead]:sticky");
  expect(scroller?.className).toContain("max-h-[70svh]");
});
