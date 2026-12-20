// The budget and forbidden modules of each bundle entry; check.ts enforces them (rules in its header).

export type Rule = {
  /** Max minified + gzipped bytes Polymorph adds, with tailwind-merge counted as already in the app. */
  readonly budget: number;
  /** Module paths that must not appear in this entry's bundle. */
  readonly forbid: readonly RegExp[];
  /** Overrides TOTAL_CAP: for the full barrel, and for entries whose Radix primitive alone exceeds it (Popover, DropdownMenu, …). */
  readonly cap?: number;
};

const PRESET_ENGINE = /polymorph\/dist\/preset\/(?:palette|color|css)\.js$/u;
const ANY_PRESET = /polymorph\/dist\/preset\//u;
const ADAPTERS = /polymorph\/dist\/icons\/adapters\//u;
const CLI = /polymorph\/dist\/cli\//u;
const ICON_LIBRARIES = /node_modules\/(?:lucide-react|@tabler|@phosphor-icons|@heroicons|@hugeicons|@remixicon)\//u;
// Radix is one umbrella package; only these small utilities may come along with Button/Provider.
const RADIX_EXCEPT_SLOT = /@radix-ui\/react-(?!slot|compose-refs|direction|primitive)/u;
const RADIX = /@radix-ui\//u;
// Only the map-frame entry may bundle Leaflet (the app's optional peer).
const LEAFLET = /node_modules\/leaflet\//u;
const TAILWIND_VARIANTS = /tailwind-variants/u;
const PROVIDER = /polymorph\/dist\/provider\//u;
// The defaults and icon contexts: server-safe parts read app-wide defaults and icons without them.
const CONTEXTS = /polymorph\/dist\/(?:provider\/defaults|icons\/context(?:-glyph)?)\.js$/u;
// The name-to-glyph map behind <Icon name>: components import one module per built-in glyph instead.
const ICON_MAP = /polymorph\/dist\/icons\/icon\.js$/u;

export const RULES: Readonly<Record<string, Rule>> = {
  "app-shell": { budget: 2920, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  button: { budget: 2500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  icon: { budget: 1630, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  provider: { budget: 540, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX_EXCEPT_SLOT] },
  // Preset b: the type and shape tables (variables and per-shape rules) add about 2.1 KB.
  "theme-scope": { budget: 9940, forbid: [ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  // Precomputed preset CSS: none of the preset engine.
  "static-theme-scope": { budget: 380, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  "preset-decode": { budget: 2000, forbid: [PRESET_ENGINE, ADAPTERS, CLI, RADIX, TAILWIND_VARIANTS, /react/u] },
  "lucide-adapter": { budget: 4000, forbid: [ANY_PRESET, CLI, RADIX, TAILWIND_VARIANTS] },
  label: { budget: 620, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  input: { budget: 840, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "otp-input": { budget: 1220, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  textarea: { budget: 810, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "native-select": { budget: 2080, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, CONTEXTS] },
  field: { budget: 2410, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "field-props": {
    budget: 320,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  "input-group": { budget: 3790, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "file-drop": { budget: 1240, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "number-input": { budget: 4450, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "color-input": { budget: 3070, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "password-input": { budget: 4500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  checkbox: { budget: 8100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "radio-group": { budget: 14_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  switch: { budget: 7100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  slider: { budget: 13_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "copy-button": {
    budget: 3260,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX],
  },
  // includes Leaflet 1.9 (the app's optional peer), about 50 KB, measured 50 684 B + 3 %
  "map-frame": { budget: 52_210, cap: 62_730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  toggle: { budget: 5260, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "toggle-group": { budget: 11_920, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "button-group": { budget: 4640, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Server-safe layout primitives: no provider context, no Radix (own Slot), no variant runtime (static class maps).
  layout: {
    budget: 2870,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER, TAILWIND_VARIANTS],
  },
  "description-list": {
    budget: 790,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  "scroll-area": {
    budget: 710,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  "aspect-ratio": {
    budget: 640,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  separator: {
    budget: 650,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  skeleton: { budget: 580, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  kbd: { budget: 740, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  badge: { budget: 2540, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  tag: { budget: 2070, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, ICON_MAP] },
  "tags-input": { budget: 3680, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  spinner: {
    budget: 880,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, ICON_MAP, CONTEXTS],
  },
  dialog: { budget: 19_620, cap: 38_400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  command: { budget: 23_500, cap: 38_400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "alert-dialog": { budget: 19_980, cap: 38_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  sheet: { budget: 19_630, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "drag-handle": { budget: 5150, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  popover: { budget: 29_450, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  combobox: { budget: 32_880, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "multi-select": { budget: 33_590, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  tooltip: { budget: 25_030, cap: 45_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "context-menu": { budget: 36_770, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "dropdown-menu": { budget: 36_650, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  toaster: { budget: 11_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  card: { budget: 1130, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  item: { budget: 3050, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "ordered-list": { budget: 3790, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  tree: { budget: 2280, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  splitter: { budget: 1900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  avatar: { budget: 4700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  alert: { budget: 1650, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  empty: { budget: 1740, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "password-strength": { budget: 760, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  steps: {
    budget: 2070,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  meter: { budget: 730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS] },
  "radial-meter": { budget: 1570, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  progress: { budget: 900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "relative-time": {
    budget: 860,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  // Client part: holds a clock and reads the defaults context.
  freshness: { budget: 1580, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  // Sticky header (P34); named scroll region (P30).
  table: { budget: 1300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  "table-sort": {
    budget: 2280,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS],
  },
  // Checkbox renders ContextGlyph since P25 (+38 B).
  "table-select": { budget: 8340, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  tabs: { budget: 12_900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Heading uses a variant recipe, like Button.
  heading: { budget: 2230, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  container: { budget: 700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // asChild (P27) bundles Slot.
  "dated-list": { budget: 1780, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  pane: { budget: 740, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "heatmap-calendar": { budget: 940, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  calendar: { budget: 4290, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  "date-picker": { budget: 34_650, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "date-range-picker": { budget: 34_690, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "month-view": { budget: 4120, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "status-bar": { budget: 1730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  eyebrow: { budget: 1430, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  section: { budget: 1720, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  prose: { budget: 920, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "code-block": { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  stat: { budget: 860, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  // domain, threshold, gaps and band (issue #61): the geometry module is the growth.
  // 1750: the finite checks for NaN and Infinity (D2 review).
  sparkline: { budget: 1750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  status: { budget: 900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "time-series": { budget: 4420, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "bar-chart": { budget: 3500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "tile-grid": { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, TAILWIND_VARIANTS] },
  rating: { budget: 1020, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  price: { budget: 660, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  breadcrumb: { budget: 2200, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  pagination: { budget: 3820, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-footer": { budget: 610, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "site-header": { budget: 3420, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-header-sheet": { budget: 20_950, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // Accordion and Collapsible share Radix's collapsible primitive, so they are measured together.
  accordion: { budget: 11_480, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // cn, variants and Slot: the public helpers to write your own part.
  helpers: { budget: 1960, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // The full barrel grows with every component, so it has its own total cap instead of TOTAL_CAP.
  // Measured size + 3% after the SaaS wave (polymorph-0023); + 50 B for RadialMeter (polymorph-0026).
  everything: { budget: 126_140, cap: 136_980, forbid: [CLI, ICON_LIBRARIES, LEAFLET] },
};
