# @omega24/polymorph

React components built on Radix and Tailwind CSS 4, designed for phones (Pixel 8, iPhone 15) and large screens (1080p, 1440p, 4K) with equal weight.

> Early development. Not ready for use yet.

## Install

Needs React 19 and Tailwind CSS 4.3+ already set up in your app.

Not on npm yet: install from git as the [repository README](https://github.com/0mega24/polymorph#install) shows.
The commands below work once the package is on npm.

```sh
pnpm add @omega24/polymorph
pnpm exec polymorph init
```

Use this viewport tag so layouts reach under the notch and resize above the on-screen keyboard:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
/>
```

`init` adds two imports after `@import "tailwindcss";` in your main CSS file, writes `polymorph.css` next to it with the default theme, and records the theme in `package.json`.

```tsx
import { Button } from "@omega24/polymorph";

<Button variant="outline">Save</Button>;
```

### Imports: a core and specialised parts

| Import                         | Parts                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| `@omega24/polymorph`           | the core: buttons, form fields, overlays, layout, display, app shell                     |
| `@omega24/polymorph/inputs`    | combobox, multi-select, tags, colour, file drop, one-time code, number, password, rating |
| `@omega24/polymorph/dates`     | calendar, date pickers, month view, relative time, freshness, dated list                 |
| `@omega24/polymorph/charts`    | bar chart, time series, sparkline, radial meter, heatmap calendar                        |
| `@omega24/polymorph/workspace` | command palette, splitter, tree, pane, status bar, drag handle, ordered list             |
| `@omega24/polymorph/site`      | site header and footer, section, prose, price, eyebrow, code block, tile grid, container |
| `@omega24/polymorph/map-frame` | a Leaflet map (install `leaflet`)                                                        |

The specialised parts are built from the core ones. Each import is tree-shaken: you bundle only the parts you use.

### Smaller CSS: scan only the parts you use

`theme.css` makes Tailwind scan every part of the package, so your CSS has the classes of all parts. To keep only
the parts you use, import `theme-core.css` in place of `theme.css` and add `@source` lines for the `icons` folder
and the folders of your parts (the path goes from your CSS file to `node_modules`):

```css
@import "tailwindcss";
@import "@omega24/polymorph/theme-core.css";
@source "../node_modules/@omega24/polymorph/dist/icons";
@source "../node_modules/@omega24/polymorph/dist/components/{button,card,item}";
@import "./polymorph.css";
```

Add the parts that your parts use too: for example `table` uses `button` and `checkbox`, and `site-header` uses
`button`, `sheet`, `dialog` and `overlay` (see the imports in `dist/components/<part>/`). A part that is not in the
list renders without its styles, with no error. `polymorph init` writes the `theme.css` import; change it by hand.

## Themes are preset codes

A preset code (e.g. `aOtf7KZr2Cdk`) holds the whole look: colours, radius, density, fonts, icon library. The same code always produces the same CSS.

```sh
pnpm exec polymorph apply <code>             # switch theme; installs the fonts/icons it needs
pnpm exec polymorph preset decode <code>     # what's inside a code
pnpm exec polymorph preset encode '{"brandHue": 30}'
pnpm exec polymorph preset random
```

Version `b` codes (start with `b`) add a `type` and a `shape` paradigm (`swiss`, `metro`, `tufte`, `rams`, `wabi`, `calm`, `mono`), tinted or dark-only backgrounds (`scheme`, `bgTone`, `bgChroma`), tinted text (`inkHue`, `inkChroma`, `inkTone`), `primaryTone`, an inverted `band` and a `signalHue`. `LOOK_PALETTES` has 14 ready palettes and `LOOK_TYPE_FONTS` the fonts each type was drawn with. `a` codes keep decoding and keep their CSS; a config without these fields still encodes as an `a` code.

How the type, shape and colour axes work, what exists, what is missing and how to build a custom theme: [docs/design-system.md](../../docs/design-system.md). Layout and colour guidance: [docs/layout-and-colour.md](../../docs/layout-and-colour.md).

Text colours in every preset meet WCAG AA contrast (AAA with `"contrast": "high"`).

To switch themes at runtime, or theme one section differently:

```ts
import { applyPreset } from "@omega24/polymorph/preset";

applyPreset("aOtf7KZr2Cdk", document.querySelector("#sidebar")!);
```

## Write your own part

Build a part the way Polymorph builds its own with four exports: `variants` (a recipe of classes per variant),
`VariantProps` (the recipe's props as a type), `cn` (joins classes; it knows the theme names such as
`font-heading` and `rounded-control`, which your own `tailwind-merge` does not) and `Slot` (for `asChild`).

```tsx
import { cn, Slot, variants } from "@omega24/polymorph";
import type { VariantProps } from "@omega24/polymorph";
import type { ComponentProps } from "react";

const tagVariants = variants({
  base: "inline-flex items-center rounded-chip px-2 text-sm",
  variants: { tone: { neutral: "bg-muted", brand: "bg-primary text-primary-foreground" } },
  defaultVariants: { tone: "neutral" },
});

type TagProps = ComponentProps<"span"> & VariantProps<typeof tagVariants> & { asChild?: boolean };

export function Tag({ tone, asChild = false, className, ...props }: TagProps) {
  const Comp = asChild ? Slot : "span";
  return <Comp className={tagVariants({ tone, className })} {...props} />;
}
```

Use `cn` to join a Polymorph recipe with your classes: `cn(buttonVariants({ size: "sm" }), "w-full")`.

## Migration

### 0.x: recipes without tailwind-variants

The exported `*Variants` recipes (for example `buttonVariants`) no longer come from `tailwind-variants`. Calls stay
the same: `buttonVariants({ size: "sm", className })`, and slot recipes such as `dialogVariants().content()`. A
recipe still has `variants` and `defaultVariants`. Removed: `extend`, `base`, `slots`, `compoundVariants` and
`compoundSlots` on a recipe, and the `tailwind-variants` types. If you extended a recipe with
`tv({ extend: buttonVariants })`, build your own recipe and join it with `buttonVariants()` through `cn`.

## Component defaults and server components

`<PolymorphProvider components={{ Card: { variant: "featured" } }}>` sets default props per component. Display
components without state (Card, Badge, Button, Item, AppShell, Table, …) render in React Server Components with no
client JavaScript, so they read app-wide defaults that are not React context:

```ts
// polymorph.config.ts: import it in the root layout and in one client component
import { setComponentDefaults, setIcons } from "@omega24/polymorph";
import { lucide } from "@omega24/polymorph/icons/lucide";

setComponentDefaults({ Card: { variant: "featured" } });
setIcons(lucide);
```

The root `PolymorphProvider` with `components` or `icons` calls `setComponentDefaults` or `setIcons` too, which is
enough for a client-only (Vite) app. Limit: a nested `PolymorphProvider components` or `icons` changes only
interactive components (Dialog, Checkbox, …); the display components (and Breadcrumb, Spinner and NativeSelect)
keep the app-wide defaults and icons. Set them once at start-up, never per request.
