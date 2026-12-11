import type { PresetConfig } from "./fields.ts";
import type { ShapeName } from "./shape-vars.ts";
import { NAMES, SHAPE_VARS } from "./shape-vars.ts";

const HAIR = "color-mix(in oklch, var(--foreground) 15%, transparent)";

/** Variables of a shape paradigm (names without the leading `--`). Empty for `default`. */
export function shapeVars(shape: PresetConfig["shape"]): [string, string][] {
  if (shape === "default") {
    return [];
  }
  return Object.entries(SHAPE_VARS[shape]).map(([key, value]) => [NAMES[key] ?? key, value]);
}

/**
 * Structural rules that cannot be variables, aimed at `data-slot` names (owned by the components).
 * `self` targets the preset element itself; `wide` applies inside a container at least 900px wide.
 */
type Rule = {
  readonly selector: string;
  readonly decls: readonly string[];
  readonly self?: true;
  readonly wide?: true;
};
const ALT = '[data-slot="section"][data-tone="alt"]';
const FIRST = '[data-slot="tile-grid"] > :first-child';
const HEADER = '[data-slot="site-header"]';
const SHOT = '[data-slot="card"][data-variant="shot"]';
const ROW = '[data-slot="dated-row"]';
const SECTION_HEADING = '[data-slot="heading"][data-size="section"]';
const NO_HEADER_BORDER: Rule = { selector: HEADER, decls: ["border-bottom-width: 0"] };

// Inside a filled tile every colour that normally sits on the page is re-pointed to the tile's foreground,
// and default buttons invert so they stay visible.
const FILL = "var(--brand, var(--primary))";
const ON_FILL = "var(--brand-foreground, var(--primary-foreground))";
const MUTED = "color-mix(in oklch, currentColor 80%, transparent)";
const tile = (fill: string, onFill: string): string[] => [
  `background: ${fill}`,
  `color: ${onFill}`,
  `--foreground: ${onFill}`,
  `--card-foreground: ${onFill}`,
  `--muted-foreground: ${MUTED}`,
  `--pm-button: ${onFill}`,
  `--pm-button-foreground: ${fill}`,
];

const SHAPE_RULES: Record<ShapeName, readonly Rule[]> = {
  swiss: [
    { selector: HEADER, decls: ["border-bottom: 2px solid var(--foreground)"] },
    { selector: SECTION_HEADING, decls: ["border-top: 2px solid currentColor", "padding-top: 0.875rem"] },
  ],
  metro: [
    NO_HEADER_BORDER,
    { selector: '[data-slot="tile-grid"] > [data-slot="card"]', decls: ["min-height: 9.375rem"] },
    { selector: FIRST, decls: tile(FILL, ON_FILL) },
    { selector: `${FIRST} [data-slot="eyebrow"]`, decls: ["color: inherit", "opacity: 0.8"] },
    { selector: `${ALT} ${FIRST}`, decls: tile(ON_FILL, FILL) },
    {
      selector: ROW,
      decls: [
        "border-width: 0",
        "margin-bottom: 0.25rem",
        "padding-inline: 1rem",
        "background: color-mix(in oklch, currentColor 6%, transparent)",
      ],
    },
    { selector: SHOT, decls: ["border-width: 0"] },
  ],
  tufte: [
    NO_HEADER_BORDER,
    { selector: ALT, decls: [`border-top: 1px solid ${HAIR}`] },
    { selector: SHOT, decls: ["border-color: var(--foreground)"] },
    { selector: '[data-slot="prose"]', decls: ["width: 62%"], wide: true },
    {
      selector: '[data-slot="sidenote"]',
      decls: [
        "float: inline-end",
        "clear: inline-end",
        "width: 50%",
        "margin: 0.3em -62% 0 0",
        "padding: 0",
        "border: 0",
      ],
      wide: true,
    },
    { selector: '[data-slot="sidenote"]::before', decls: ['content: "† "', "color: var(--primary)"], wide: true },
  ],
  rams: [
    NO_HEADER_BORDER,
    {
      selector: '[data-slot="eyebrow"]::before',
      decls: [
        'content: ""',
        "display: inline-block",
        "width: 0.4375rem",
        "height: 0.4375rem",
        "margin-inline-end: 0.5rem",
        "border-radius: 50%",
        "background: var(--brand, var(--primary))",
        "vertical-align: 1px",
      ],
    },
    { selector: `${ALT} [data-slot="card"]`, decls: ["background: var(--background)"] },
    { selector: ROW, decls: ["border-width: 0", "border-radius: 0.75rem", "padding-inline: 1rem"] },
    {
      selector: `${ROW}:nth-child(odd)`,
      decls: ["background: color-mix(in oklch, var(--foreground) 4%, transparent)"],
    },
    {
      selector: SHOT,
      decls: [
        "border-radius: 1.25rem",
        "box-shadow: 0 1.5rem 3rem -1.75rem color-mix(in oklch, var(--foreground) 45%, transparent)",
      ],
    },
  ],
  wabi: [
    NO_HEADER_BORDER,
    { selector: '[data-slot="card"]', decls: [`border-inline-start: 1px solid ${HAIR}`] },
    { selector: '[data-slot="card"]:nth-child(3n+2)', decls: ["margin-top: clamp(1.5rem, 4cqi, 4rem)"], wide: true },
    { selector: '[data-slot="section-rail"]', decls: ["margin-inline-start: clamp(0px, 7cqi, 6.875rem)"], wide: true },
    { selector: "[data-offgrid]", decls: ["margin-inline-end: calc(-1 * clamp(0px, 5cqi, 5rem))"], wide: true },
  ],
  calm: [
    {
      selector: "::before",
      self: true,
      decls: [
        'content: ""',
        "display: block",
        "position: sticky",
        "top: 0",
        "z-index: 5",
        "height: 3px",
        // --pm-progress is the scroll or task progress the page sets (default 0%); the filled part uses the brand colour.
        `background: linear-gradient(90deg, var(--brand, var(--primary)) 0 var(--pm-progress, 0%), ${HAIR} var(--pm-progress, 0%))`,
      ],
    },
    { selector: HEADER, decls: [`border-bottom: 1px solid ${HAIR}`] },
    { selector: ALT, decls: [`border-top: 1px solid ${HAIR}`] },
    {
      selector: '[data-slot="button"][data-variant="default"]',
      decls: ["box-shadow: 0 0 0 5px color-mix(in oklch, var(--brand, var(--primary)) 16%, transparent)"],
    },
    {
      selector: SHOT,
      decls: [
        "border-width: 0",
        `box-shadow: 0 0 0 1px ${HAIR}, 0 0 5rem -1.25rem color-mix(in oklch, var(--signal, var(--destructive)) 45%, transparent)`,
      ],
    },
    {
      selector: '[data-slot="stat"][data-size="lg"] [data-slot="stat-value"]',
      decls: ["font-size: clamp(2.375rem, 4.4cqi, 4rem)"],
    },
  ],
};

const rule = (scope: string, { selector, decls, self }: Rule, indent: string): string =>
  `${indent}${scope}${self ? "" : " "}${selector} {\n${decls.map((decl) => `${indent}  ${decl};`).join("\n")}\n${indent}}`;

/** CSS rules for the active shape's structure, under `scope` (the preset selector). */
export function shapeRules(shape: PresetConfig["shape"], scope: string): string[] {
  if (shape === "default") {
    return [];
  }
  const rules = SHAPE_RULES[shape];
  const wide = rules.filter((item) => item.wide === true);
  return [
    ...rules.filter((item) => item.wide !== true).map((item) => rule(scope, item, "")),
    ...(wide.length > 0
      ? [`@container (min-width: 56.25rem) {\n${wide.map((item) => rule(scope, item, "  ")).join("\n")}\n}`]
      : []),
  ];
}
