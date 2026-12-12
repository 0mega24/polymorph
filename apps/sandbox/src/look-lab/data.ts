import { DEFAULT_CONFIG, encode, LOOK_PALETTES, LOOK_TYPE_FONTS } from "@omega24/polymorph/preset";
import type { LookPaletteName } from "@omega24/polymorph/preset";

export const PAGES = {
  landing: "Product landing",
  personal: "Personal site",
  blog: "Blog index",
  article: "Blog article",
  product: "Product page",
  portfolio: "Studio portfolio",
  docs: "Docs · changelog",
  pricing: "Pricing",
} as const;
export type PageKey = keyof typeof PAGES;

export const TYPES = {
  swiss: ["Swiss", "heavy grotesk, tight tracking, caps labels"],
  metro: ["Metro", "light lowercase headings as signage"],
  tufte: ["Tufte", "book serif, italic heads, roman labels"],
  rams: ["Rams", "neutral sans, mono labels and figures"],
  wabi: ["Wabi-sabi", "display serif with wide-spaced labels"],
  calm: ["Calm", "quiet sans, small heads, mono data"],
  mono: ["Mono", "monospace page, bold heads, mono labels"],
} as const;
type TypeKey = keyof typeof TYPES;

export const SHAPES = {
  swiss: ["Swiss grid", "rail labels, heavy rules, ink bands"],
  metro: ["Metro", "tiles, 6px gutters, full-colour bands"],
  tufte: ["Tufte", "margin notes, hairlines, no chrome"],
  rams: ["Rams", "rounded panels, pills, dot markers"],
  wabi: ["Wabi-sabi", "asymmetric, staggered, wide air"],
  calm: ["Calm", "periphery line, sparse, signal glow"],
} as const;
type ShapeKey = keyof typeof SHAPES;

/** Name, page background, accent: only for the switcher swatches. */
export const COLORS = {
  paper: ["Paper & red", "#f6f4ee", "#c62a1f"],
  klein: ["Klein blue", "#f2efe6", "#1b2bbf"],
  acid: ["Acid", "#0e0f0c", "#d5ff3b"],
  riso: ["Riso", "#f5eee0", "#ff4fa3"],
  amber: ["Amber terminal", "#15110a", "#ffb547"],
  plum: ["Plum & apricot", "#2a1230", "#ff9f6e"],
  safety: ["Safety orange", "#d5d8da", "#ff4f00"],
  pistachio: ["Pistachio & cocoa", "#d3e3c2", "#3a2218"],
  blueprint: ["Blueprint", "#0c2246", "#7fd3ff"],
  lilac: ["Lilac & forest", "#dbd3f1", "#12301e"],
  mustard: ["Mustard", "#e8b52c", "#1b1611"],
  oxblood: ["Oxblood & bone", "#f1e7df", "#6e1424"],
  coral: ["Coral & teal", "#fff1ea", "#ff6f59"],
  clay: ["Clay", "#e8ddd0", "#9b4a2c"],
} as const satisfies Record<LookPaletteName, readonly [string, string, string]>;
type ColorKey = keyof typeof COLORS;

export const VIEWS = { page: "Full page", perm: "All 36 type × shape", palettes: "All 14 colours" } as const;
type ViewKey = keyof typeof VIEWS;

export type Look = { type: TypeKey; shape: ShapeKey; color: ColorKey };
export const PRESETS: Record<string, Look> = {
  A: { type: "swiss", shape: "swiss", color: "safety" },
  B: { type: "metro", shape: "metro", color: "klein" },
  C: { type: "tufte", shape: "tufte", color: "paper" },
  D: { type: "calm", shape: "calm", color: "paper" },
};

export type LabState = Look & { page: PageKey; view: ViewKey; phone: boolean };
const INITIAL: LabState = {
  page: "landing",
  type: "swiss",
  shape: "swiss",
  color: "paper",
  view: "page",
  phone: false,
};

export const keysOf = <T extends object>(map: T): (keyof T & string)[] =>
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- Object.keys of a literal map
  Object.keys(map) as (keyof T & string)[];

const VALUE_MAPS = { page: PAGES, type: TYPES, shape: SHAPES, color: COLORS, view: VIEWS } as const;

/** Reads `#page=blog&type=metro&shape=metro&color=riso&view=page` like the lab does; unknown values are ignored. */
export function readHash(hash: string): LabState {
  const params = new URLSearchParams(hash.replace(/^#/u, ""));
  const next: LabState = { ...INITIAL };
  for (const field of keysOf(VALUE_MAPS)) {
    const value = params.get(field);
    if (value !== null && value in VALUE_MAPS[field]) {
      Object.assign(next, { [field]: value });
    }
  }
  return next;
}

export const toHash = (state: LabState): string =>
  `#${new URLSearchParams({ page: state.page, type: state.type, shape: state.shape, color: state.color, view: state.view })}`;

const codes = new Map<string, string>();

/** The Polymorph preset code of one look: type, shape and a palette, with the fonts the type was drawn with. */
export function lookCode({ type, shape, color }: Look): string {
  const key = `${type}/${shape}/${color}`;
  let code = codes.get(key);
  if (code === undefined) {
    code = encode({ ...DEFAULT_CONFIG, type, shape, ...LOOK_PALETTES[color], ...LOOK_TYPE_FONTS[type] });
    codes.set(key, code);
  }
  return code;
}

type Field = keyof typeof VALUE_MAPS;

/** `{ field: value }` when `value` is one of the field's keys, otherwise nothing changes. */
export function patchFor(field: Field, value: string): Partial<LabState> {
  return value in VALUE_MAPS[field] ? { [field]: value } : {};
}
