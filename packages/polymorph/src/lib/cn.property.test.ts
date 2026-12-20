import { array, assert, constantFrom, oneof, property, stringMatching, uniqueArray } from "fast-check";
import { expect, test } from "vitest";

import { cn } from "./cn.ts";

// Words tailwind-merge does not know: it keeps them as they are, in order.
const word = stringMatching(/^q[a-z]{1,6}$/u);
const spacing = constantFrom("0", "1", "2", "4", "8", "px");
const token = oneof(
  word,
  spacing.map((size) => `p-${size}`),
  spacing.map((size) => `px-${size}`),
  constantFrom("font-heading", "font-sans", "rounded-control", "rounded-md", "pt-safe", "p-safe"),
);
const noise = (text: string): (string | false | null | undefined)[] => [text, undefined, false, null, ""];

test("unknown classes keep their order; falsy values and extra spaces drop out", async () => {
  await assert(
    property(uniqueArray(word, { maxLength: 6 }), (list) => {
      expect(cn(...list.flatMap((text) => noise(text)))).toBe(list.join(" "));
      expect(cn(` ${list.join("   ")} `)).toBe(list.join(" "));
    }),
  );
});

test("the later of two conflicting utilities wins, in any position", async () => {
  await assert(
    property(spacing, spacing, array(word, { maxLength: 3 }), (first, last, others) => {
      const out = cn(`p-${first}`, ...others, `p-${last}`).split(" ");

      expect(out).toContain(`p-${last}`);
      expect(out.filter((name) => name.startsWith("p-"))).toHaveLength(1);
    }),
  );
});

test("cn is idempotent", async () => {
  await assert(
    property(array(token, { maxLength: 8 }), (tokens) => {
      const once = cn(...tokens);

      expect(cn(once)).toBe(once);
    }),
  );
});
