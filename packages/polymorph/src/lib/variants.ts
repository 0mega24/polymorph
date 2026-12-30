// Variant recipes over cn: the part of tailwind-variants the components use (base, slots, variants,
// defaultVariants, compoundVariants), in a few hundred bytes instead of the ~6.5 KB tv runtime.
// Class order is tv's: base, each variant axis in definition order, compound classes, then class and className.
import { cn } from "./cn.ts";

type ClassValue = string | readonly string[] | undefined;
type ClassProps = { class?: ClassValue; className?: ClassValue };
type SlotClasses = Readonly<Record<string, ClassValue>>;
type VariantMap = Readonly<Record<string, Readonly<Record<string, ClassValue | SlotClasses>>>>;
type BoolKey<Key> = Key extends "true" | "false" ? boolean : Key;
type Choice<Variants extends VariantMap> = { [Axis in keyof Variants]?: BoolKey<keyof Variants[Axis]> | undefined };

type Options<Variants extends VariantMap, Slots extends SlotClasses | undefined> = {
  base?: ClassValue;
  slots?: Slots;
  variants?: Variants;
  defaultVariants?: Choice<Variants>;
  compoundVariants?: readonly (Choice<Variants> & ClassProps)[];
};

type SlotFn = (props?: ClassProps) => string;
type Call<Variants extends VariantMap, Slots> = (
  props?: Choice<Variants> & ClassProps,
) => Slots extends SlotClasses ? Record<keyof Slots | "base", SlotFn> : string;

export type Recipe<Variants extends VariantMap = VariantMap, Slots = undefined> = Call<Variants, Slots> & {
  readonly variants: Variants;
  readonly defaultVariants: Choice<Variants>;
};

/** The variant props a recipe takes, e.g. `VariantProps<typeof buttonVariants>`. */
export type VariantProps<Of> = Of extends Recipe<infer Variants, infer _Slots> ? Choice<Variants> : never;

type Settings = {
  readonly base?: ClassValue;
  readonly variants: VariantMap;
  readonly defaults: Readonly<Record<string, unknown>>;
  readonly compound: readonly (Readonly<Record<string, unknown>> & ClassProps)[];
};

const isSlotClasses = (value: unknown): value is SlotClasses =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** The variant and compound classes of one slot ("base" for a recipe without slots). */
function classesFor(settings: Settings, choice: Readonly<Record<string, unknown>>, slot: string): ClassValue[] {
  const chosen = (axis: string): unknown => choice[axis] ?? settings.defaults[axis];
  const out: ClassValue[] = [];
  for (const [axis, values] of Object.entries(settings.variants)) {
    const key = chosen(axis);
    const value = typeof key === "string" || typeof key === "boolean" ? values[String(key)] : undefined;
    if (isSlotClasses(value)) {
      out.push(value[slot]);
    } else if (slot === "base") {
      out.push(value);
    }
  }
  if (slot === "base") {
    for (const { class: cls, className, ...when } of settings.compound) {
      if (Object.entries(when).every(([axis, value]) => chosen(axis) === value)) {
        out.push(cls, className);
      }
    }
  }
  return out;
}

const given = (value: ClassValue): boolean => value !== undefined && value.length > 0;

/** One slot's classes, merged once; class and className are merged on top only when the caller gives them. */
function slotFn(classes: ClassValue[]): SlotFn {
  const merged = cn(classes);
  return (slotProps: ClassProps = {}) =>
    given(slotProps.class) || given(slotProps.className) ? cn(classes, slotProps.class, slotProps.className) : merged;
}

type AxisKeys = { readonly axis: string; readonly keys: readonly string[] };

const NOT_A_KEY = -1;
const EXTRA_DIGITS = 3; // no value, true, false

/** 0 no value, 1..n a key, n+1/n+2 true/false: compounds tell a boolean from its key string. */
function digitOf(value: unknown, keys: readonly string[]): number {
  if (value === undefined) {
    return 0;
  }
  if (typeof value === "boolean") {
    return keys.length + (value ? 1 : 2);
  }
  const index = typeof value === "string" ? keys.indexOf(value) : -1;
  return index === -1 ? NOT_A_KEY : index + 1;
}

/** A number for the choice, one digit per axis; undefined when a value is not one of the recipe's keys. */
function memoKey(
  axes: readonly AxisKeys[],
  defaults: Readonly<Record<string, unknown>>,
  props: Readonly<Record<string, unknown>>,
): number | undefined {
  let key = 0;
  for (const { axis, keys } of axes) {
    const digit = digitOf(props[axis] ?? defaults[axis], keys);
    if (digit === NOT_A_KEY) {
      return undefined;
    }
    key = key * (keys.length + EXTRA_DIGITS) + digit;
  }
  return key;
}

export function variants<
  const Variants extends VariantMap = Record<string, never>,
  const Slots extends SlotClasses | undefined = undefined,
>(options: Options<Variants, Slots>): Recipe<Variants, Slots> {
  const settings: Settings = {
    base: options.base,
    variants: options.variants ?? {},
    defaults: options.defaultVariants ?? {},
    compound: options.compoundVariants ?? [],
  };
  const { slots } = options;
  const all: SlotClasses = { base: settings.base, ...slots };
  const axes: AxisKeys[] = Object.entries(settings.variants).map(([axis, values]) => ({
    axis,
    keys: Object.keys(values),
  }));
  // A compound on a prop that is not an axis would make the result depend on a prop outside the memo key.
  const memoize = settings.compound.every((when) =>
    Object.keys(when).every((key) => key === "class" || key === "className" || key in settings.variants),
  );
  // The slot functions per choice: the same choice gives the same classes, so tailwind-merge runs once per choice
  // and not on every render (it was the top SSR cost). Only choices of the recipe's own keys are kept: the memo
  // cannot grow past the number of key combinations.
  const memo = new Map<number, Readonly<Record<string, SlotFn>>>();

  const build = (props: Readonly<Record<string, unknown>>): Readonly<Record<string, SlotFn>> =>
    Object.fromEntries(
      Object.entries(all).map(([slot, classes]) => [slot, slotFn([classes, ...classesFor(settings, props, slot)])]),
    );
  const slotFns = (props: Readonly<Record<string, unknown>>): Readonly<Record<string, SlotFn>> => {
    const key = memoize ? memoKey(axes, settings.defaults, props) : undefined;
    const cached = key === undefined ? undefined : memo.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const fns = build(props);
    if (key !== undefined) {
      memo.set(key, fns);
    }
    return fns;
  };
  const call = (props: Readonly<Record<string, unknown>> & ClassProps = {}): unknown => {
    const fns = slotFns(props);
    return slots === undefined ? fns["base"]?.(props) : fns;
  };
  // The typed signature cannot be checked against the untyped body; variants.test.ts and variants.property.test.ts cover it.
  /* oxlint-disable typescript/no-unsafe-type-assertion */
  return Object.assign(call as Call<Variants, Slots>, {
    variants: settings.variants as Variants,
    defaultVariants: settings.defaults as Choice<Variants>,
  });
  /* oxlint-enable typescript/no-unsafe-type-assertion */
}
