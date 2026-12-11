// @vitest-environment happy-dom
import { expect, test } from "vitest";

import { applyPreset } from "./apply.ts";
import { encode } from "./codec.ts";
import { DEFAULT_CONFIG } from "./fields.ts";

test("applyPreset scopes a preset to an element and injects its CSS once", () => {
  const code = encode({ ...DEFAULT_CONFIG, brandHue: 30 });
  const section = document.createElement("section");
  document.body.append(section);

  applyPreset(code, section);
  applyPreset(code, document.documentElement);

  expect(section.dataset["pmPreset"]).toBe(code);
  expect(document.documentElement.dataset["pmPreset"]).toBe(code);

  const styles = document.head.querySelectorAll(`#pm-preset-${code}`);

  expect(styles).toHaveLength(1);
  expect(styles[0]?.textContent).toContain(`[data-pm-preset="${code}"] {`);
});

test("applyPreset rejects malformed codes", () => {
  expect(() => {
    applyPreset("not-a-code");
  }).toThrow(/Invalid Polymorph preset code/u);
});
