import { expect, test } from "vitest";

import { parseHex } from "./parse-hex.ts";

test.each([
  ["#2563EB", "#2563eb"],
  ["2563eb", "#2563eb"],
  ["#abc", "#aabbcc"],
  ["F0a", "#ff00aa"],
])("%s parses to %s", (input, expected) => {
  expect(parseHex(input)).toBe(expected);
});

test.each(["", "#", "#12", "#1234", "#12345", "#1234567", "#ggg", "red", "##fff"])("%j is not a colour", (input) => {
  expect(parseHex(input)).toBeNull();
});
