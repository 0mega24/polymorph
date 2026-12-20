import { assert, integer, property } from "fast-check";
import { expect, test } from "vitest";

import { addDays, parseIso, toIso } from "./date.ts";

// Days from 1900-01-01 to about 2199.
const day = integer({ min: 0, max: 109_500 }).map((offset) => addDays("1900-01-01", offset));

test("toIso(parseIso(x)) gives x back", async () => {
  await assert(
    property(day, (iso) => {
      expect(toIso(parseIso(iso))).toBe(iso);
    }),
  );
});

test("addDays(addDays(x, n), -n) gives x back", async () => {
  await assert(
    property(day, integer({ min: -5000, max: 5000 }), (iso, n) => {
      expect(addDays(addDays(iso, n), -n)).toBe(iso);
    }),
  );
});
