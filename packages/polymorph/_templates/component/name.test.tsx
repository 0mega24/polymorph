// @vitest-environment happy-dom
// Copy to src/components/<name>/<name>.test.tsx; replace `name`/`Name`. Test behaviour and every variant.
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Name } from "./name.tsx";

afterEach(cleanup);

test("renders with its data-slot", () => {
  const { container } = render(<Name>Text</Name>);
  expect(container.querySelector('[data-slot="name"]')).not.toBeNull();
});
