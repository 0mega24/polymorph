# Theming

Tasks for the look of your app. For how a preset code works inside, and to build your own theme, read
[design-system.md](./design-system.md). For colour and layout advice, read
[layout-and-colour.md](./layout-and-colour.md).

## Pick a preset

- Make a random code: `pnpm exec polymorph preset random`.
- See what a code holds: `pnpm exec polymorph preset decode <code>`.
- Browse in Storybook: run `make run` in this repo. The toolbar sets the preset and light or dark mode.
- Make a code from settings: `pnpm exec polymorph preset encode '{"brandHue": 30}'`.

## Theme the whole app

```sh
pnpm exec polymorph apply <code>
```

The command rewrites `polymorph.css` and installs the fonts and the icon package the preset needs.
The result is static: it adds no preset code to your JavaScript bundle.

## Theme one part

Wrap the part in `ThemeScope`. It works in server components and in SSR.

```tsx
import { ThemeScope } from "@omega24/polymorph";

<ThemeScope preset="aOtf7KZr2Cdk">…</ThemeScope>;
```

`ThemeScope` throws on an invalid code. In a client bundle with a fixed code, use `StaticThemeScope`.
It takes the CSS from `pnpm exec polymorph preset css <code>`, so the preset engine stays out of the bundle:

```tsx
import { StaticThemeScope } from "@omega24/polymorph";

<StaticThemeScope preset="aOtf7KZr2Cdk" css={css}>
  …
</StaticThemeScope>;
```

All four ways to apply a code are in the table in [design-system.md](./design-system.md).

## Switch at run time

Use `applyPreset` from a client component, for example in a settings screen.

```ts
import { applyPreset } from "@omega24/polymorph/preset";

applyPreset("aOtf7KZr2Cdk", document.querySelector("#sidebar")!);
```

The second argument is optional. Without it, the preset applies to the whole page.

## Light and dark mode

The `dark:` variant follows the system setting. Two classes override it:

- Add `dark` to an element to force dark mode for it and its children.
- Add `light` to force light mode.

Storybook does this in its theme decorator: it passes the class to `ThemeScope` through `className`.

```tsx
<ThemeScope preset="aOtf7KZr2Cdk" className="dark bg-background text-foreground">
  …
</ThemeScope>
```

To let users choose, set the class on `<html>` from your own toggle. Polymorph has no theme toggle.

## Display mode (wallboards and TVs)

Set `data-display` on `<html>` for a screen read from 3 m. Every size in Polymorph is in `rem`, and `rem` follows
only the root font size, so the mode must sit on `<html>` (a `ThemeScope` is a `<div>` and cannot scale anything).

```html
<html data-display>
```

- The root font size is multiplied by `--pm-display-scale` (1.5 by default). Tune it with an inline style:
  `<html data-display style="--pm-display-scale: 2">`.
- At 1080p the root font is 24px at scale 1.5. `text-9xl` is then about 192px (a clock) and `text-6xl` about 90px
  (key numbers). `Stat size="lg"` follows its container and reaches 144px at most.
- Add the `pixel-shift` class to static parts (the clock, the header). It moves the element at most 2px on each axis
  over about 10 minutes, only in display mode, to spread burn-in. It uses the `translate` property, so it does not
  fight a `transform`. Reduced motion ends it, like all animations.
- `data-display="night"` dims the page with `filter: brightness(0.6)`. The filter is on the root: on any other
  element it would break `position: fixed`. Pair it with the `dark` class.

Night schedule: a client snippet that checks once a minute.

```ts
function applyNight(from = 22, to = 6) {
  const hour = new Date().getHours();
  const night = hour >= from || hour < to;
  const root = document.documentElement;
  root.dataset.display = night ? "night" : "";
  root.classList.toggle("dark", night);
}
applyNight();
setInterval(applyNight, 60_000);
```

No hover-only information: nobody hovers a wall. Do not use `Tooltip` or `title` for anything the screen must
show. Show it as text.

## Fonts

`ThemeScope` and `applyPreset` do not load fonts. To load them:

- Run `pnpm exec polymorph apply <code>`. It installs the Fontsource packages the preset uses.
- Or import the Fontsource packages yourself. `fontPackages(config)` from `@omega24/polymorph/preset` lists them.
