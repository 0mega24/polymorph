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
  const call = (props: Readonly<Record<string, unknown>> & ClassProps = {}): unknown => {
    if (slots === undefined) {
      return cn(settings.base, classesFor(settings, props, "base"), props.class, props.className);
    }
    const all: SlotClasses = { base: settings.base, ...slots };
    return Object.fromEntries(
      Object.entries(all).map(([slot, classes]) => [
        slot,
        (slotProps: ClassProps = {}) =>
          cn(classes, classesFor(settings, props, slot), slotProps.class, slotProps.className),
      ]),
    );
  };
  // The typed signature cannot be checked against the untyped body; recipe-classes.test.ts pins every output.
  /* oxlint-disable typescript/no-unsafe-type-assertion */
  return Object.assign(call as Call<Variants, Slots>, {
    variants: settings.variants as Variants,
    defaultVariants: settings.defaults as Choice<Variants>,
  });
  /* oxlint-enable typescript/no-unsafe-type-assertion */
}
