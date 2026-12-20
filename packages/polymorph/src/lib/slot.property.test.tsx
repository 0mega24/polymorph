import {
  anything,
  assert,
  constantFrom,
  array,
  dictionary,
  option,
  property,
  record,
  string,
  stringMatching,
} from "fast-check";
import type { Arbitrary } from "fast-check";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { Slot } from "./slot.tsx";

type Side = {
  title?: string;
  className?: string;
  style?: Record<string, string>;
  "aria-describedby"?: string | undefined;
  "data-x"?: string;
};
type Handler = (event: string) => unknown;

// Slot takes DOM props; the probe child takes plain ones, so the test calls it with a looser prop type.
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const LooseSlot = Slot as unknown as (props: Side & { onClick?: Handler; children: ReactNode }) => ReactNode;

/** Renders Slot over a child that records the props it gets and calls its onClick once. */
function merged(
  slot: Side & { onClick?: Handler },
  child: Side & { onClick?: Handler },
  event = "e",
): {
  props: Side;
  returned: unknown;
} {
  const seen = { props: {}, returned: undefined as unknown };
  function Probe({
    onClick,
    children: _children,
    ...props
  }: Side & { onClick?: Handler; children?: ReactNode }): ReactNode {
    seen.props = props;
    seen.returned = onClick?.(event);
    return null;
  }
  renderToStaticMarkup(
    <LooseSlot {...slot}>
      <Probe {...child} />
    </LooseSlot>,
  );
  return seen;
}

const optional = <Value,>(arb: Arbitrary<Value>): Arbitrary<Value | undefined> => option(arb, { nil: undefined });
const ids = array(stringMatching(/^[a-z]{1,4}$/u), { maxLength: 3 }).map((list) => list.join(" "));
const style = dictionary(constantFrom("color", "margin", "padding", "width"), stringMatching(/^[a-z0-9]{1,4}$/u));

/** Props of one side; a key that is undefined is left out, as JSX would do. */
const side: Arbitrary<Side> = record({
  title: optional(string({ maxLength: 4 })),
  className: optional(ids),
  style: optional(style),
  "aria-describedby": optional(ids),
  "data-x": optional(string({ maxLength: 4 })),
}).map((props) => Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)));

const joinIds = (first = "", second = ""): string | undefined => {
  const list = `${first} ${second}`.split(" ").filter(Boolean);
  return list.length > 0 ? [...new Set(list)].join(" ") : undefined;
};

/** The documented rule: child props win, except style (merged), className and aria-describedby (joined). */
function model(slot: Side, child: Side): Side {
  const out: Side = { ...slot, ...child };
  if ("style" in child) {
    out.style = { ...slot.style, ...child.style };
  }
  if ("className" in child) {
    out.className = [slot.className, child.className].filter(Boolean).join(" ");
  }
  if ("aria-describedby" in child) {
    out["aria-describedby"] = joinIds(child["aria-describedby"], slot["aria-describedby"]);
  }
  return out;
}

test("props merge by the documented rule for any mix of slot and child props", async () => {
  await assert(
    property(side, side, (slot, child) => {
      expect(merged(slot, child).props).toStrictEqual(model(slot, child));
    }),
  );
});

test("both handlers run with the event, the child's first, and the child's return value is kept", async () => {
  await assert(
    property(string(), anything(), (event, result) => {
      const calls: string[] = [];
      const slot = {
        onClick: (arg: string): void => {
          calls.push(`slot:${arg}`);
        },
      };
      const child = {
        onClick: (arg: string): unknown => {
          calls.push(`child:${arg}`);
          return result;
        },
      };

      expect(merged(slot, child, event).returned).toBe(result);
      expect(calls).toStrictEqual([`child:${event}`, `slot:${event}`]);
    }),
  );
});
