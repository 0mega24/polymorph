// @vitest-environment happy-dom
// Contract: the own Slot behaves like Radix Slot for every case the components rely on. Each case runs on both.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Slot as Radix } from "radix-ui";
import { createRef } from "react";
import type { ComponentType, ReactNode, Ref } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, test } from "vitest";

import { Slot, Slottable } from "./slot.tsx";

afterEach(cleanup);

type SlotLike = ComponentType<Record<string, unknown> & { children?: ReactNode; ref?: Ref<HTMLElement> }>;

const radixImpl = { S: Radix.Root as SlotLike, Sl: Radix.Slottable as ComponentType<{ children: ReactNode }> };
const ownImpl = { S: Slot as SlotLike, Sl: Slottable };
const impls: [string, SlotLike, ComponentType<{ children: ReactNode }>][] = [
  ["radix", radixImpl.S, radixImpl.Sl],
  ["own", ownImpl.S, ownImpl.Sl],
];

const markup = (node: ReactNode): string => renderToStaticMarkup(node);

type Impl = { S: SlotLike; Sl: ComponentType<{ children: ReactNode }> };

const markupCases: [string, (impl: Impl) => ReactNode][] = [
  [
    "child props win; className joins; style merges; aria-describedby joins",
    ({ S }) => (
      <S id="slot" title="slot" className="a b" style={{ color: "red", margin: 0 }} aria-describedby="x y" data-x="1">
        <a href="/" title="child" className="c" style={{ color: "blue" }} aria-describedby="y z">
          hi
        </a>
      </S>
    ),
  ],
  [
    "slottable: the wrapped element gets the props, the siblings become its children",
    ({ S, Sl }) => (
      <S className="nav">
        <span>icon</span>
        <Sl>
          <a href="/x" className="link">
            label
          </a>
        </Sl>
      </S>
    ),
  ],
];

test.each(markupCases)("same markup as Radix: %s", (_, make) => {
  const radix = markup(make(radixImpl));

  expect(markup(make(ownImpl))).toBe(radix);
  expect(radix).toMatchSnapshot();
});

describe.each(impls)("%s", (_, S, Sl) => {
  test("handlers: the child's runs first, then the slot's; a lone handler is kept", () => {
    const calls: string[] = [];
    render(
      <S
        onClick={() => {
          calls.push("slot");
        }}
        onFocus={() => {
          calls.push("slot-focus");
        }}
      >
        <button
          type="button"
          onClick={() => {
            calls.push("child");
          }}
        >
          go
        </button>
      </S>,
    );
    fireEvent.click(screen.getByRole("button"));
    fireEvent.focus(screen.getByRole("button"));

    expect(calls).toStrictEqual(["child", "slot", "slot-focus"]);
  });

  test("the slot ref and the child ref both get the element, and are cleared on unmount", () => {
    const slotRef = createRef<HTMLElement>();
    const seen: (HTMLElement | null)[] = [];
    const { unmount } = render(
      <S ref={slotRef}>
        <button
          type="button"
          ref={(node: HTMLButtonElement | null) => {
            seen.push(node);
          }}
        >
          go
        </button>
      </S>,
    );

    expect(slotRef.current).toBe(screen.getByRole("button"));
    expect(seen[0]).toBe(screen.getByRole("button"));

    unmount();

    expect(slotRef.current).toBeNull();
    expect(seen.at(-1)).toBeNull();
  });

  test("no children renders nothing; two children or a text Slottable throw", () => {
    expect(markup(<S className="x" />)).toBe("");
    expect(() =>
      markup(
        <S>
          <a href="/">1</a>
          <a href="/">2</a>
        </S>,
      ),
    ).toThrow(/failed to slot/u);
    expect(() =>
      markup(
        <S>
          <Sl>text</Sl>
        </S>,
      ),
    ).toThrow(/failed to slot/u);
  });
});
