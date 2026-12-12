import type { PresetConfig } from "./fields.ts";

type TypeName = Exclude<PresetConfig["type"], "default">;

// Values copied from the look lab's TYPE section. Font families are not set here: they are the
// fontSans/fontHeading/fontMono fields (see LOOK_TYPE_FONTS). `type` wins over `style` for the heading values.
const SANS = "var(--pm-font-sans)";
const MONO = "var(--pm-font-mono)";
const HEADING = "var(--pm-font-heading)";

type Spec = {
  weight: string;
  tracking: string;
  case: string;
  style: string;
  leading: string;
  h3Weight: string;
  h3Scale: string;
  eyebrow: { family: string; size: string; weight: string; case: string; tracking: string; style: string };
  numeral: string;
  /** Body text size; only Tufte differs (19px). */
  bodySize?: string;
  /** Text family of the whole page (body and headings); only mono sets it. Other types keep the font fields. */
  family?: string;
};

const SPECS: Record<TypeName, Spec> = {
  swiss: {
    weight: "700",
    tracking: "-0.045em",
    case: "none",
    style: "normal",
    leading: "0.95",
    h3Weight: "700",
    h3Scale: "1",
    eyebrow: { family: SANS, size: "0.6875rem", weight: "700", case: "uppercase", tracking: "0.14em", style: "normal" },
    numeral: HEADING,
  },
  metro: {
    weight: "300",
    tracking: "-0.02em",
    case: "lowercase",
    style: "normal",
    leading: "1",
    h3Weight: "400",
    h3Scale: "1.18",
    eyebrow: { family: SANS, size: "0.9375rem", weight: "400", case: "lowercase", tracking: "0em", style: "normal" },
    numeral: HEADING,
  },
  tufte: {
    weight: "400",
    tracking: "-0.01em",
    case: "none",
    style: "italic",
    leading: "1.05",
    h3Weight: "400",
    h3Scale: "1.15",
    eyebrow: { family: SANS, size: "0.9375rem", weight: "400", case: "none", tracking: "0em", style: "italic" },
    numeral: HEADING,
    bodySize: "1.1875rem",
  },
  rams: {
    weight: "500",
    tracking: "-0.035em",
    case: "none",
    style: "normal",
    leading: "1.02",
    h3Weight: "600",
    h3Scale: "1",
    eyebrow: { family: MONO, size: "0.6875rem", weight: "500", case: "uppercase", tracking: "0.06em", style: "normal" },
    numeral: MONO,
  },
  wabi: {
    weight: "400",
    tracking: "-0.012em",
    case: "none",
    style: "normal",
    leading: "1.04",
    h3Weight: "400",
    h3Scale: "1.2",
    eyebrow: { family: SANS, size: "0.71875rem", weight: "400", case: "lowercase", tracking: "0.3em", style: "normal" },
    numeral: HEADING,
  },
  calm: {
    weight: "500",
    tracking: "-0.025em",
    case: "none",
    style: "normal",
    leading: "1.08",
    h3Weight: "500",
    h3Scale: "1",
    eyebrow: { family: MONO, size: "0.75rem", weight: "400", case: "lowercase", tracking: "0em", style: "normal" },
    numeral: MONO,
  },
  mono: {
    weight: "700",
    tracking: "0em",
    case: "none",
    style: "normal",
    leading: "1.1",
    h3Weight: "700",
    h3Scale: "1",
    eyebrow: { family: MONO, size: "0.75rem", weight: "400", case: "lowercase", tracking: "0em", style: "normal" },
    numeral: MONO,
    family: MONO,
  },
};

/** `--pm-*` variables of a type paradigm (names without the leading `--`). Empty for `default`. */
export function typeVars(type: PresetConfig["type"]): [string, string][] {
  if (type === "default") {
    return [];
  }
  const spec = SPECS[type];
  const body: [string, string][] = spec.bodySize === undefined ? [] : [["pm-body-size", spec.bodySize]];
  const family: [string, string][] = spec.family === undefined ? [] : [["pm-type-family", spec.family]];
  return [
    ["pm-heading-weight", spec.weight],
    ["pm-heading-tracking", spec.tracking],
    ["pm-heading-case", spec.case],
    ["pm-heading-style", spec.style],
    ["pm-heading-leading", spec.leading],
    ["pm-h3-weight", spec.h3Weight],
    ["pm-h3-scale", spec.h3Scale],
    ["pm-eyebrow-family", spec.eyebrow.family],
    ["pm-eyebrow-size", spec.eyebrow.size],
    ["pm-eyebrow-weight", spec.eyebrow.weight],
    ["pm-eyebrow-case", spec.eyebrow.case],
    ["pm-eyebrow-tracking", spec.eyebrow.tracking],
    ["pm-eyebrow-style", spec.eyebrow.style],
    ["pm-numeral-family", spec.numeral],
    ...body,
    ...family,
  ];
}
