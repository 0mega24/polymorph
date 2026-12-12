# Polymorph design system

How the look of a Polymorph app is built, what exists today, what is missing, and how to make your own theme.
For page layout and colour advice, see [layout-and-colour.md](./layout-and-colour.md).

## How it works

One string, the **preset code**, holds the whole look. Everything else is derived from it.

```
preset code ──decode──▶ PresetConfig ──toCss──▶ CSS variables ──theme.css──▶ Tailwind names ──▶ component recipes
  "b3O148…"              { type, shape,          --primary, --band,           bg-band,               Button, Card,
                           brandHue, … }         --pm-heading-*, …            rounded-control, …     Section, …
```

1. **Preset code.** A version letter plus base62 of bit-packed field values. The same code always gives byte-identical CSS. `a` codes are the original field set; `b` codes add type, shape and look colour. A config that uses no `b` field still encodes as an `a` code, so existing codes never change.
2. **`toCss(config, selector)`** (pure) writes the variables for light and dark mode: shadcn's colour names (`--background`, `--primary`, …), Polymorph's extras (`--band`, `--signal`), and `--pm-*` parameters for type and shape. Options left at `"default"` write nothing, so `theme.css` falls back to the classic look.
3. **Structural rules.** Some shape differences cannot be a variable: a sidenote that floats into the margin, staggered cards, a filled first tile. `toCss` writes these as rules on `data-slot` names under the preset's selector (tables in `src/preset/shape.ts`).
4. **`theme.css`** maps the variables to Tailwind names (`bg-band`, `rounded-control`, `gap-gutter`, `font-numeral`, the `eyebrow` utility) and sets heading styles in the base layer. Every mapping has a fallback that equals the classic look.
5. **Components** use only those Tailwind names in their `*.styles.ts` recipes. A component never knows which type or shape is active.

Ways to apply a code:

| Where                                  | How                                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Whole app, static                      | `pnpm exec polymorph apply <code>`: writes `polymorph.css` and installs the fonts and icon package                        |
| One subtree, React (works in SSR)      | `<ThemeScope preset="<code>">…</ThemeScope>`                                                                              |
| One subtree, fixed code, client bundle | `<StaticThemeScope preset="<code>" css={…}>`, the CSS from `polymorph preset css <code>` (no preset engine in the bundle) |
| Runtime switch, any element            | `applyPreset(code, element)` from `@omega24/polymorph/preset`                                                             |

Fonts: `ThemeScope` and `applyPreset` do not load fonts. Use the CLI, or import the Fontsource packages yourself (`fontPackages(config)` lists them).

## The three look axes

### Type: how text behaves (`type`)

| Value   | Headings                              | Small labels (eyebrows)       | Figures      |
| ------- | ------------------------------------- | ----------------------------- | ------------ |
| `swiss` | bold 700, tight tracking, leading .95 | bold caps, wide tracking      | heading font |
| `metro` | light 300, lowercase                  | lowercase, regular            | heading font |
| `tufte` | roman 400, italic                     | italic, sentence case         | heading font |
| `rams`  | medium 500, tight                     | mono caps                     | mono         |
| `wabi`  | display serif 400                     | lowercase, very wide tracking | heading font |
| `calm`  | medium 500, small                     | mono, lowercase               | mono         |
| `mono`  | bold 700, mono page font              | mono, lowercase               | mono         |

Type sets the treatment; the font families stay separate fields (`fontSans`, `fontHeading`, `fontMono`). `LOOK_TYPE_FONTS` gives the families each type was designed with.

### Shape: how things are built (`shape`)

| Value   | Controls       | Cards                      | Sections                          | Special rules                               |
| ------- | -------------- | -------------------------- | --------------------------------- | ------------------------------------------- |
| `swiss` | square         | no panel, 2px top rule     | ink bands, label rail on the left | rule above section heads                    |
| `metro` | square         | tinted tiles, 6px gutters  | full accent-colour bands          | first tile filled                           |
| `tufte` | square         | hairline on top, no chrome | hairline between sections         | sidenotes in the margin, prose at 62% width |
| `rams`  | pills          | rounded panels with border | surface panels                    | dot before eyebrows                         |
| `wabi`  | barely rounded | left hairline only         | tinted wash                       | staggered cards, indented heads             |
| `calm`  | soft (8px)     | no chrome, wide gaps       | hairline, extra space             | thin progress line at the top               |

### Colour: the palette

Version `a` fields: `brandHue`, `brandChroma`, `neutralHue`, `neutralChroma`, `accent`, `chart`, `contrast`.
Version `b` adds:

| Field                            | Range                     | What it does                                                             |
| -------------------------------- | ------------------------- | ------------------------------------------------------------------------ |
| `scheme`                         | `both`, `light`, `dark`   | Lock the palette to one mode (mustard is light-only, acid dark-only)     |
| `bgTone`                         | auto or OKLCH L 0.10–1.00 | Background lightness                                                     |
| `bgChroma`                       | auto or 0–0.16            | Background tint strength (greys stop at 0.045)                           |
| `inkHue`, `inkChroma`, `inkTone` | auto or values            | Coloured body text (Klein blue ink, amber terminal)                      |
| `primaryTone`                    | auto or L value           | Lightness of the main colour                                             |
| `band`                           | `ink`, `accent`           | What an inverted section uses: the text colour or the brand colour       |
| `signalHue`                      | auto or hue               | The attention colour (`--signal`), used only for things that need action |

`LOOK_PALETTES` has 14 ready palettes: `paper`, `klein`, `acid`, `riso`, `amber`, `plum`, `safety`, `pistachio`, `blueprint`, `lilac`, `mustard`, `oxblood`, `coral`, `clay`.

Bright fills: `--brand` / `--brand-foreground` (`bg-brand`) is the brand colour fitted only against its own text, so neon pinks and oranges stay bright on buttons, bands and filled tiles. `primary` stays fitted for use as text on the page.

Every palette is **contrast-fitted**: text pairs meet WCAG AA (4.5:1; AAA with `contrast: "high"`) and UI marks meet 3:1. If a value you ask for fails, the generator moves its lightness until it passes. Example: riso's bright pink fails as text on cream, so `primary` comes out darker than the lab's pink.

## Make a custom theme

1. **Start from parts.** Pick a type, a shape and a palette, then change what you want:

   ```ts
   import { DEFAULT_CONFIG, LOOK_PALETTES, LOOK_TYPE_FONTS, encode } from "@omega24/polymorph/preset";

   const code = encode({
     ...DEFAULT_CONFIG,
     type: "tufte",
     shape: "swiss",
     ...LOOK_PALETTES.oxblood,
     ...LOOK_TYPE_FONTS.tufte,
     radius: 0.25,
   });
   ```

2. **Or from the CLI.** Pass only the fields you change:

   ```sh
   pnpm exec polymorph preset encode '{"type":"swiss","shape":"rams","brandHue":30}'   # → b37DWXZI9oReuCe
   pnpm exec polymorph preset decode b37DWXZI9oReuCe
   pnpm exec polymorph apply b37DWXZI9oReuCe
   ```

3. **Your own palette.** Choose in this order:
   - the background (`bgTone`, `bgChroma`, `neutralHue`); `scheme` if it only works light or dark;
   - the text (`inkHue`/`inkChroma`/`inkTone`), or leave it on auto for near-black or near-white;
   - one brand hue and chroma (`brandHue`, `brandChroma`, `primaryTone`);
   - `band` and `signalHue` last.

   Check the result with `polymorph preset decode` and a page that has text on every surface. The sandbox look lab does this.

4. **Mix per section.** Wrap a section in its own `ThemeScope`, for example a dark band in a light page.
5. **Try combinations.** Run `pnpm sandbox` and open `/look-lab`. It shows 8 page types, every type × shape pair and every palette. `apps/sandbox/src/look-lab/data.ts` shows how it builds the code for each combination.

## What exists

**Preset engine:** `encode`, `decode`, `toCss`, `applyPreset`, `ThemeScope`, `randomConfig`, contrast helpers, `LOOK_PALETTES`, `LOOK_TYPE_FONTS`, `StaticThemeScope`, CLI (`init`, `apply`, `preset decode|encode|random|css`).

**Components:** one row per group (Radix primitive, client or server-safe, gzip size, story) in the generated
[component index](../packages/polymorph/src/components/_index.md) (`make docs` rebuilds it).

**Demo apps:** the Atlas app (dashboard, inbox, settings, landing) and the look lab (`/look-lab`) in `apps/sandbox`; Storybook in `apps/docs`.

## What does not exist yet

- **shadcn parity: 17 to go.** Calendar, Carousel, Chart, Combobox, Command, Context Menu, Data Table, Date Picker, Drawer, Hover Card, Input OTP, Menubar, Navigation Menu, Resizable, Scroll Area, Select, Typography. (Sidebar is covered by `AppShell` and `SidebarLayout`. shadcn's Form is now `Field` plus form guides; `Field` exists.)
- **Known differences from the HTML look lab** (small; the 16 gaps it found are fixed):
  - in metro, every `TileGrid` fills its first tile; the lab fills only some grids;
  - Inter Tight stands in for Helvetica, so swiss headings set a little tighter;
  - wide layouts start at the `expanded` container size (840px), not 900px;
  - the swiss header rule spans the full header, not only the content column;
  - attention (`signal`) colours match the lab's hue but are fitted for contrast, so some are lighter or darker.
- **Not designed yet:** motion per shape, chart colours per palette, dark variants for light-only palettes, icons per type.

## Rules for component authors

- In custom CSS, read the raw variables (`var(--brand, var(--primary))`, `var(--band)`), not Tailwind's `--color-*` names. The `--color-*` names are set once at the root, so inside a `ThemeScope` they still give the root theme's colours.

- Use the Tailwind names from `theme.css` (`rounded-control`, `bg-card-surface`, `gap-gutter`, `eyebrow`, …). Do not read `--pm-*` variables in a component unless no name exists.
- Give every part a `data-slot`. Shape rules target slots, so a new slot is how a component takes part in a shape.
- A component must look like the classic shadcn component when no `b` field is set (the fallbacks).
- Old `a` snapshots in `src/preset/__snapshots__/` must never change.
- Phone and 4K have equal weight: check 412px and 3840px. Use size classes and container queries, not device checks.
