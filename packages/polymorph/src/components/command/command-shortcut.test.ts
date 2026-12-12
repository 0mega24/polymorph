// @vitest-environment happy-dom
import { expect, test } from "vitest";

import { matchesShortcut } from "./command-shortcut.ts";

const key = (init: KeyboardEventInit): KeyboardEvent => new KeyboardEvent("keydown", init);

test("mod matches Ctrl or Meta and the key in any case", () => {
  expect(matchesShortcut(key({ key: "k", ctrlKey: true }), "mod+k")).toBe(true);
  expect(matchesShortcut(key({ key: "K", metaKey: true }), "mod+k")).toBe(true);
  expect(matchesShortcut(key({ key: "k" }), "mod+K")).toBe(false);
});

test("the modifiers must match exactly", () => {
  expect(matchesShortcut(key({ key: "k", ctrlKey: true, shiftKey: true }), "mod+k")).toBe(false);
  expect(matchesShortcut(key({ key: "k", ctrlKey: true, altKey: true }), "mod+k")).toBe(false);
  expect(matchesShortcut(key({ key: "j", ctrlKey: true }), "mod+k")).toBe(false);
});

test("ctrl, meta, alt and shift name one modifier each", () => {
  expect(matchesShortcut(key({ key: "j", ctrlKey: true }), "ctrl+j")).toBe(true);
  expect(matchesShortcut(key({ key: "j", metaKey: true }), "ctrl+j")).toBe(false);
  expect(matchesShortcut(key({ key: "j", metaKey: true }), "meta+j")).toBe(true);
  expect(matchesShortcut(key({ key: "j", altKey: true }), "alt+j")).toBe(true);
  expect(matchesShortcut(key({ key: "j", shiftKey: true }), "shift+j")).toBe(true);
  expect(matchesShortcut(key({ key: "/" }), "/")).toBe(true);
});
