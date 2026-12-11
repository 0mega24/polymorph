import { expect, test } from "vitest";

import { paginationRange } from "./pagination-range.ts";

test.each([
  [1, 1, [1]],
  [1, 3, [1, 2, 3]],
  [1, 5, [1, 2, "end-ellipsis", 5]],
  [3, 5, [1, 2, 3, 4, 5]],
  [1, 10, [1, 2, "end-ellipsis", 10]],
  [5, 10, [1, "start-ellipsis", 4, 5, 6, "end-ellipsis", 10]],
  [4, 10, [1, 2, 3, 4, 5, "end-ellipsis", 10]],
  [10, 10, [1, "start-ellipsis", 9, 10]],
  [1, 0, []],
])("page %i of %i shows %j", (page, count, expected) => {
  expect(paginationRange(page, count)).toStrictEqual(expected);
});

test("siblings widens the window around the page", () => {
  expect(paginationRange(10, 20, 2)).toStrictEqual([1, "start-ellipsis", 8, 9, 10, 11, 12, "end-ellipsis", 20]);
});
