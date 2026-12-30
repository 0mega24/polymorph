// The budget and forbidden modules of each bundle entry; check.ts enforces them (rules in its header).

export type Rule = {
  /** Max minified + gzipped bytes of Polymorph's own code: the measured size plus 5% (at least 100 B). */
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
  "app-shell": { budget: 3000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  button: { budget: 2600, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  icon: { budget: 1750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  provider: { budget: 450, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX_EXCEPT_SLOT] },
  // Preset b: the type and shape tables (variables and per-shape rules) add about 2.1 KB.
  "theme-scope": { budget: 10_150, forbid: [ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  // Precomputed preset CSS: none of the preset engine.
  "static-theme-scope": { budget: 500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  "preset-decode": { budget: 2050, forbid: [PRESET_ENGINE, ADAPTERS, CLI, RADIX, TAILWIND_VARIANTS, /react/u] },
  "lucide-adapter": { budget: 650, forbid: [ANY_PRESET, CLI, RADIX, TAILWIND_VARIANTS] },
  label: { budget: 700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  input: { budget: 950, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "otp-input": { budget: 1350, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX] },
  textarea: { budget: 900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "native-select": { budget: 2150, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, CONTEXTS] },
  field: { budget: 2500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "field-props": {
    budget: 450,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  "input-group": { budget: 3950, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "file-drop": { budget: 1350, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "number-input": { budget: 4650, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "color-input": { budget: 3250, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  "password-input": { budget: 4750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  checkbox: { budget: 1300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "radio-group": { budget: 1000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  switch: { budget: 1050, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  slider: { budget: 1250, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "copy-button": {
    budget: 3400,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX],
  },
  // includes Leaflet 1.9 (the app's optional peer), about 50 KB of the total
  "map-frame": { budget: 4200, cap: 62_730, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  toggle: { budget: 2000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "toggle-group": { budget: 2400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "button-group": { budget: 2800, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Server-safe layout primitives: no provider context, no Radix (own Slot), no variant runtime (static class maps).
  layout: {
    budget: 2950,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER, TAILWIND_VARIANTS],
  },
  "description-list": {
    budget: 900,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  "scroll-area": {
    budget: 850,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  "aspect-ratio": {
    budget: 750,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  separator: {
    budget: 750,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS],
  },
  skeleton: { budget: 700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  kbd: { budget: 850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, CONTEXTS] },
  badge: { budget: 2600, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  tag: { budget: 2200, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, ICON_MAP] },
  "tags-input": { budget: 3850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, ICON_MAP] },
  spinner: {
    budget: 1000,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS, ICON_MAP, CONTEXTS],
  },
  dialog: { budget: 3350, cap: 38_400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  command: { budget: 7850, cap: 38_400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "alert-dialog": { budget: 3050, cap: 38_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  sheet: { budget: 3300, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "drag-handle": { budget: 1950, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  popover: { budget: 1850, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  combobox: { budget: 5750, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "multi-select": { budget: 6500, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  tooltip: { budget: 2250, cap: 45_000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  "context-menu": { budget: 2250, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "dropdown-menu": { budget: 2250, cap: 57_500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  toaster: { budget: 2050, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  card: { budget: 1250, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  item: { budget: 3150, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "ordered-list": { budget: 3950, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  tree: { budget: 2400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  splitter: { budget: 2000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  avatar: { budget: 850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  alert: { budget: 1700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  empty: { budget: 1800, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "password-strength": { budget: 900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  steps: {
    budget: 2200,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  meter: { budget: 850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS] },
  "radial-meter": { budget: 1700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  progress: { budget: 1000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "relative-time": {
    budget: 1000,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS, TAILWIND_VARIANTS],
  },
  // Client part: holds a clock and reads the defaults context.
  freshness: { budget: 1650, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, TAILWIND_VARIANTS] },
  // Sticky header (P34); named scroll region (P30).
  table: { budget: 1400, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  "table-sort": {
    budget: 2300,
    forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS],
  },
  // Checkbox renders ContextGlyph since P25 (+38 B).
  "table-select": { budget: 1550, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  tabs: { budget: 1150, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES] },
  // Heading uses a variant recipe, like Button.
  heading: { budget: 2300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  container: { budget: 550, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // asChild (P27) bundles Slot.
  "dated-list": { budget: 1900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  pane: { budget: 850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "heatmap-calendar": { budget: 1050, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  calendar: { budget: 4100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX] },
  "date-picker": { budget: 7100, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "date-range-picker": { budget: 7150, cap: 49_100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  "month-view": { budget: 4050, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "status-bar": { budget: 1800, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  eyebrow: { budget: 1500, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  section: { budget: 1800, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  prose: { budget: 1000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "code-block": { budget: 750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  stat: { budget: 950, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  // domain, threshold, gaps and band (issue #61): the geometry module is the growth.
  sparkline: { budget: 1850, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  status: { budget: 1000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "time-series": { budget: 4600, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "bar-chart": { budget: 3600, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, CONTEXTS] },
  "tile-grid": { budget: 750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, TAILWIND_VARIANTS] },
  rating: { budget: 1100, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  price: { budget: 750, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  breadcrumb: { budget: 2300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  // Destructive variant from P31 (buttonVariants).
  pagination: { budget: 3900, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-footer": { budget: 700, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, CONTEXTS] },
  "site-header": { budget: 3550, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP, RADIX, CONTEXTS] },
  "site-header-sheet": { budget: 4800, cap: 38_300, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // Accordion and Collapsible share Radix's collapsible primitive, so they are measured together.
  accordion: { budget: 1550, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, ICON_MAP] },
  // cn, variants and Slot: the public helpers to write your own part.
  helpers: { budget: 2000, forbid: [ANY_PRESET, ADAPTERS, CLI, ICON_LIBRARIES, RADIX, PROVIDER] },
  // The full barrel grows with every component, so it has its own total cap instead of TOTAL_CAP.
  everything: { budget: 62_850, cap: 142_650, forbid: [CLI, ICON_LIBRARIES, LEAFLET] },
};
