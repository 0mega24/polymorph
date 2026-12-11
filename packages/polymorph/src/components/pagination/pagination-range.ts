export type PaginationRangeItem = number | "start-ellipsis" | "end-ellipsis";

/**
 * The pages to show for `page` of `count`: the first, the last and `siblings` pages on each side of `page`. A gap of
 * one page shows that page; a longer gap shows an ellipsis (each has its own name, so it can be a React key).
 */
export function paginationRange(page: number, count: number, siblings = 1): PaginationRangeItem[] {
  const around = Array.from({ length: siblings * 2 + 1 }, (_unused, offset) => page - siblings + offset);
  const pages = [...new Set([1, ...around, count])]
    .filter((item) => item >= 1 && item <= count)
    .toSorted((left, right) => left - right);
  const items: PaginationRangeItem[] = [];
  let previous = 0;
  for (const item of pages) {
    if (item - previous === 2) {
      items.push(item - 1);
    } else if (item - previous > 2) {
      items.push(item <= page ? "start-ellipsis" : "end-ellipsis");
    }
    items.push(item);
    previous = item;
  }
  return items;
}
