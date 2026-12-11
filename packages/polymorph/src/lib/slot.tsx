// asChild without @radix-ui/react-slot: the same merge rules as Radix Slot (lib/slot.test.tsx runs both),
// for apps that use no Radix primitive. Radix primitives bring their own Slot.
import { Children, cloneElement, Fragment, isValidElement, useCallback } from "react";
import type { HTMLAttributes, ReactElement, ReactNode, Ref, RefCallback } from "react";

type AnyProps = Record<string, unknown>;
type Element = ReactElement<AnyProps & { children?: ReactNode; ref?: Ref<unknown> }>;

export type SlotProps = HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> | undefined };

/** Marks the child that receives the Slot's props when the Slot has other children around it. */
export function Slottable({ children }: { children: ReactNode }): ReactNode {
  return children;
}

function setRef<Value>(ref: Ref<Value> | undefined, node: Value | null): (() => void) | undefined {
  if (typeof ref === "function") {
    const cleanup = ref(node);
    return typeof cleanup === "function" ? cleanup : undefined;
  }
  if (ref) {
    ref.current = node;
  }
  return undefined;
}

// React 19 ref callbacks may return a cleanup; then React does not call them again with null.
function composeRefs<Value>(a: Ref<Value> | undefined, b: Ref<Value> | undefined): RefCallback<Value> {
  return (node) => {
    const cleanups = [setRef(a, node), setRef(b, node)];
    return () => {
      for (const [index, ref] of [a, b].entries()) {
        const cleanup = cleanups[index];
        if (cleanup) {
          cleanup();
        } else {
          setRef(ref, null);
        }
      }
    };
  };
}

function joinIds(...values: unknown[]): string | undefined {
  const ids = new Set(values.flatMap((value) => (typeof value === "string" ? value.trim().split(/\s+/u) : [])));
  ids.delete("");
  return ids.size > 0 ? [...ids].join(" ") : undefined;
}

type Handler = (...args: unknown[]) => unknown;
const isHandler = (value: unknown): value is Handler => typeof value === "function";
const isObject = (value: unknown): value is object => typeof value === "object" && value !== null;

function mergeHandlers(slot: unknown, child: unknown): unknown {
  if (isHandler(slot) && isHandler(child)) {
    return (...args: unknown[]): unknown => {
      const result: unknown = child(...args);
      slot(...args);
      return result;
    };
  }
  return slot ?? child;
}

// Child props win, except handlers (both run), style (merged), className and aria-describedby (joined).
function mergeProps(slot: AnyProps, child: AnyProps): AnyProps {
  const merged: AnyProps = { ...slot, ...child };
  for (const key of Object.keys(child)) {
    if (/^on[A-Z]/u.test(key)) {
      merged[key] = mergeHandlers(slot[key], child[key]);
    } else if (key === "style") {
      const slotStyle = slot[key];
      const childStyle = child[key];
      merged[key] = { ...(isObject(slotStyle) ? slotStyle : {}), ...(isObject(childStyle) ? childStyle : {}) };
    } else if (key === "className") {
      merged[key] = [slot[key], child[key]].filter(Boolean).join(" ");
    } else if (key === "aria-describedby") {
      merged[key] = joinIds(child[key], slot[key]);
    }
  }
  return merged;
}

/** The element that receives the props: the Slottable's child (siblings become its children), or the only child. */
function findTarget(children: ReactNode): { target: Element | null; hasSlottable: boolean } {
  const rest: ReactNode[] = [];
  const found: (Element | null)[] = [];
  let hasSlottable = false;
  Children.forEach(children, (child) => {
    if (isValidElement<{ children: ReactNode }>(child) && child.type === Slottable) {
      hasSlottable = true;
      const inner = child.props.children;
      const element = isValidElement<Element["props"]>(inner) ? inner : null;
      found.push(element);
      rest.push(element?.props.children);
    } else {
      rest.push(child);
    }
  });
  const target = found.at(-1);
  if (target) {
    return { target: cloneElement<Element["props"]>(target, undefined, rest), hasSlottable };
  }
  if (!hasSlottable && Children.count(children) === 1 && isValidElement<Element["props"]>(children)) {
    return { target: children, hasSlottable };
  }
  return { target: null, hasSlottable };
}

/** Renders its child element with the Slot's props merged in (the `asChild` pattern). */
export function Slot({ children, ref, ...slotProps }: SlotProps): ReactNode {
  const { target, hasSlottable } = findTarget(children);
  const childRef = target?.props.ref;
  // oxlint-disable-next-line react/preserve-manual-memoization -- a stable callback ref, as Radix's useComposedRefs
  const composed = useCallback((node: unknown) => composeRefs(ref, childRef)(node), [ref, childRef]);
  if (!target) {
    // Radix renders nothing for an empty child (null, false, "") and throws for anything else.
    if (children !== undefined && children !== null && children !== false && children !== "") {
      throw new Error(
        hasSlottable
          ? "Slot failed to slot onto its `Slottable`. Expected `Slottable` to receive a single React element child."
          : "Slot failed to slot onto its children. Expected a single React element child or `Slottable`.",
      );
    }
    return children;
  }
  const merged = mergeProps(slotProps, target.props);
  if (target.type !== Fragment) {
    merged["ref"] = ref ? composed : childRef;
  }
  // oxlint-disable-next-line react/refs -- the element carries the ref prop; nothing reads ref.current
  return cloneElement(target, merged);
}
