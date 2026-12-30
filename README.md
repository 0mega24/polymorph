# Polymorph

<img src="docs/images/blocks-desktop.png" alt="Five demo blocks in three columns: payout threshold, team members, savings targets, preferences and a claimable balance; light mode on the left half and dark mode on the right half">

Polymorph (`@omega24/polymorph`) is a set of React 19 components built on [Radix](https://www.radix-ui.com/) primitives and Tailwind CSS v4. It covers forms, overlays, dates, charts, workspace parts such as a command palette, panes and trees, and marketing pages. Parts without interaction render on the server.

- **Pay for what you import.** The core import is small. Specialised parts live in `/inputs`, `/dates`, `/charts`, `/workspace`, `/site` and `/map-frame`.
- **One code for the whole look.** A short code sets colour, corners, density, type, shape and motion.
- **Readable under every preset.** Text meets WCAG AA contrast whichever preset you pick.
- **Tested on real device sizes.** CI checks every component at the size of an Android phone, an iPhone and a desktop for overflow and 44 px touch targets.

> **Status:** early. Version 0.1.0 is not on npm yet.

## Gallery

### Atlas, a working demo

Atlas is a task board built with Polymorph. You can add, edit, search and drag tasks with a mouse, a finger or the arrow keys, and your tasks stay in the browser. A theme panel changes the look as you watch, and the page link carries the theme, so anyone who opens it sees the same look. Run it with `pnpm sandbox`. [Source](apps/sandbox/src).

<img src="docs/images/atlas-board-desktop.png" alt="Atlas task board on desktop: four columns of task cards, light on the left half and dark on the right half">

<img src="docs/images/atlas-board-phone.png" alt="Atlas task board on a phone: search, the new task button and two columns of cards" width="390">

### Dashboard

Stat cards, an alert and a table. The left half is light mode and the right half is dark mode. [Story source](apps/docs/stories/demo-app.stories.tsx).

<img src="docs/images/atlas-dashboard-desktop.png" alt="Atlas dashboard on desktop: alert and stat cards, light on the left half and dark on the right half">

<img src="docs/images/atlas-dashboard-phone.png" alt="Atlas dashboard on a phone: alert and stat cards in two columns" width="358">

### Landing page

A hero with a badge, heading, text, buttons and an image. [Story source](apps/docs/stories/demo-app.stories.tsx).

<img src="docs/images/atlas-landing-desktop.png" alt="Atlas landing page hero on desktop: text and buttons beside an image">

<img src="docs/images/atlas-landing-phone.png" alt="Atlas landing page hero on a phone: text and buttons above an image" width="390">

### Dialog

A modal on desktop and a bottom sheet on a phone, both in dark mode. [Story source](apps/docs/stories/dialog.stories.tsx).

<img src="docs/images/dialog-desktop.png" alt="Dialog in dark mode on desktop: a centred box with a title, text and two buttons">

<img src="docs/images/dialog-phone.png" alt="Dialog in dark mode on a phone: a bottom sheet with a title, text and two buttons" width="390">

The images come from `make screenshots` (Chromium, scale 2, PNG; the frame of each image is in [e2e/screenshots.spec.ts](e2e/screenshots.spec.ts)). `make run` opens every story.

## At a glance

The numbers and the code in the Theming section come from `make readme`.

<!-- generated:glance -->

- 1021 unit tests.
- Coverage: 99.25% of lines, 94.73% of branches.
- 101 bundle entries, each under its gzip budget. `button` adds 2468 bytes.

<!-- end:glance -->

## Install

Needs React 19 and Tailwind CSS 4.3+ in your app.

The package is not on npm yet, so `pnpm add @omega24/polymorph` does not work yet. Until it is, install it from git.
The `prepare` script builds `dist/` on install. pnpm 10 builds a git dependency only when you allow it, so add
this to `pnpm-workspace.yaml` first (pnpm 11 and later: `allowBuilds`):

```yaml
onlyBuiltDependencies:
  - "@omega24/polymorph"
```

```sh
pnpm add "git+https://github.com/0mega24/polymorph.git#<commit or tag>&path:/packages/polymorph"
pnpm exec polymorph init   # adds the CSS imports and writes polymorph.css with the default theme
```

Viewport tag, CLI commands and runtime theming: [packages/polymorph/README.md](packages/polymorph/README.md).

## Docs

- [Getting started](docs/getting-started.md): a first screen in Vite or Next.js.
- [Theming](docs/theming.md): pick a preset, theme the app or one part, switch at run time, dark mode, fonts.
- [Server and client](docs/server-and-client.md): what runs where in a Next.js app.
- [Recipes](docs/recipes.md): a settings form, stat tiles, a delete confirmation and an app layout.
- [Design system](docs/design-system.md): how presets work and how to make a theme.
- [Layout and colour](docs/layout-and-colour.md): page layout and colour advice.

## Theming

One short code holds the whole look: colours, radius, density, type, shape, fonts and icons.
The same code always gives the same CSS, and every preset meets WCAG AA text contrast.
`pnpm exec polymorph apply <code>` switches the theme of the whole app. The parts below show what one set of
components does under other settings. In the code, `Sample` stands for a component of your app.

### Presets

`ThemeScope` themes one part of the page with a code. Here six presets style the same card.

<img src="docs/images/theming-presets.png" alt="One card in six presets: Default, Warm red, Sharp compact, Round comfortable, Vivid green and Cool triadic" width="948">

<!-- generated:code-presets -->

```tsx
function Themed({ code }: { code: string }) {
  return (
    <ThemeScope preset={code} className="bg-background p-4 text-foreground">
      <Sample />
    </ThemeScope>
  );
}
```

<!-- end:code-presets -->

### Light and dark

Add the class `light` or `dark` to force a mode for an element and its children.

<img src="docs/images/theming-light-dark.png" alt="The same card in light and in dark mode" width="900">

<!-- generated:code-light-dark -->

```tsx
function Themes({ code }: { code: string }) {
  return (
    <>
      <ThemeScope preset={code} className="light bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
      <ThemeScope preset={code} className="dark bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
    </>
  );
}
```

<!-- end:code-light-dark -->

### Nested themes

A `ThemeScope` inside another one changes only its own part. The page keeps its theme.

<img src="docs/images/theming-nested.png" alt="A card in the page theme, and below it a card in a nested theme" width="448">

<!-- generated:code-nested -->

```tsx
function Page({ inner }: { inner: string }) {
  return (
    <main className="grid gap-4 bg-background p-4 text-foreground">
      <Sample />
      <ThemeScope preset={inner} className="rounded-lg bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
    </main>
  );
}
```

<!-- end:code-nested -->

### Component defaults

`setComponentDefaults` gives every instance of a component the same props. Before and after, with the same
buttons:

<img src="docs/images/theming-defaults.png" alt="Left: four buttons with the default size and shape. Right: the same four buttons, large, round and in capitals" width="992">

<!-- generated:code-defaults -->

```tsx
// Call once at start-up: every Button gets these props.
function setupDefaults() {
  setComponentDefaults({ Button: { size: "lg", className: "rounded-full uppercase" } });
}
```

<!-- end:code-defaults -->

### Variants

`variants` makes a class recipe. Put it in the `className` of a component to add a look of your own.

<img src="docs/images/theming-variant.png" alt="Two buttons before and after a pill recipe" width="488">

<!-- generated:code-variant -->

```tsx
const pill = variants({
  base: "rounded-full px-6 font-semibold shadow-md",
  variants: { tone: { brand: "", soft: "bg-accent text-accent-foreground hover:bg-accent/80" } },
  defaultVariants: { tone: "brand" },
});

function PillButtons() {
  return (
    <>
      <Button className={pill()}>Save</Button>
      <Button className={pill({ tone: "soft" })}>Later</Button>
    </>
  );
}
```

<!-- end:code-variant -->

### Preset CSS

The CLI prints the CSS of a code, for `StaticThemeScope` or for your own stylesheet.

<!-- generated:preset-css -->

```sh
pnpm exec polymorph preset css aOtf7KbnIE76
```

<details>
<summary>The CSS</summary>

```css
/* Polymorph preset aOtf7KbnIE76. Generated: change the preset code, not this file. */

[data-pm-preset="aOtf7KbnIE76"] {
  --radius: 0.625rem;
  --pm-density: 1;
  --pm-font-scale: 1;
  --pm-border-width: 1px;
  --pm-shadow-strength: 0.5;
  --pm-motion: 1;
  --pm-surface-blur: 0px;
  --pm-font-sans:
    ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --pm-font-heading: var(--pm-font-sans);
  --pm-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  --pm-heading-weight: 600;
  --pm-heading-tracking: -0.015em;
  --pm-control-weight: 500;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0.03 40);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0.03 40);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0.03 40);
  --primary: oklch(0.55 0.2 25);
  --primary-foreground: oklch(0.985 0.0076 40);
  --secondary: oklch(0.97 0.0153 40);
  --secondary-foreground: oklch(0.145 0.03 40);
  --muted: oklch(0.97 0.0153 40);
  --muted-foreground: oklch(0.546 0.03 40);
  --accent: oklch(0.96 0.0411 205);
  --accent-foreground: oklch(0.145 0.03 40);
  --destructive: oklch(0.577 0.2354 27.32);
  --destructive-foreground: oklch(0.985 0.0076 40);
  --border: oklch(0.922 0.03 40);
  --input: oklch(0.922 0.03 40);
  --ring: oklch(0.68 0.16 25);
  --chart-1: oklch(0.6 0.17 25);
  --chart-2: oklch(0.6 0.1587 50);
  --chart-3: oklch(0.6 0.1266 75);
  --chart-4: oklch(0.6 0.17 0);
  --chart-5: oklch(0.6 0.17 340);
  --sidebar: oklch(0.985 0.0076 40);
  --sidebar-foreground: oklch(0.145 0.03 40);
  --sidebar-primary: oklch(0.55 0.2 25);
  --sidebar-primary-foreground: oklch(0.985 0.0076 40);
  --sidebar-accent: oklch(0.97 0.0153 40);
  --sidebar-accent-foreground: oklch(0.145 0.03 40);
  --sidebar-border: oklch(0.922 0.03 40);
  --sidebar-ring: oklch(0.68 0.16 25);
}

@media (pointer: coarse) {
  [data-pm-preset="aOtf7KbnIE76"] {
    --pm-density: 1.125;
  }
}

[data-pm-preset="aOtf7KbnIE76"].dark,
.dark [data-pm-preset="aOtf7KbnIE76"] {
  --background: oklch(0.145 0.03 40);
  --foreground: oklch(0.985 0.0076 40);
  --card: oklch(0.205 0.03 40);
  --card-foreground: oklch(0.985 0.0076 40);
  --popover: oklch(0.205 0.03 40);
  --popover-foreground: oklch(0.985 0.0076 40);
  --primary: oklch(0.7 0.1908 25);
  --primary-foreground: oklch(0.145 0.03 40);
  --secondary: oklch(0.269 0.03 40);
  --secondary-foreground: oklch(0.985 0.0076 40);
  --muted: oklch(0.269 0.03 40);
  --muted-foreground: oklch(0.708 0.03 40);
  --accent: oklch(0.3 0.05 205);
  --accent-foreground: oklch(0.985 0.0076 40);
  --destructive: oklch(0.704 0.1877 22.22);
  --destructive-foreground: oklch(0.145 0.03 40);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.6 0.16 25);
  --chart-1: oklch(0.505 0.17 25);
  --chart-2: oklch(0.5 0.1323 50);
  --chart-3: oklch(0.5 0.1056 75);
  --chart-4: oklch(0.505 0.17 0);
  --chart-5: oklch(0.505 0.17 340);
  --sidebar: oklch(0.205 0.03 40);
  --sidebar-foreground: oklch(0.985 0.0076 40);
  --sidebar-primary: oklch(0.7 0.1908 25);
  --sidebar-primary-foreground: oklch(0.145 0.03 40);
  --sidebar-accent: oklch(0.269 0.03 40);
  --sidebar-accent-foreground: oklch(0.985 0.0076 40);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.6 0.16 25);
}

@media (prefers-color-scheme: dark) {
  :root:not(.light) [data-pm-preset="aOtf7KbnIE76"]:not(.light),
  [data-pm-preset="aOtf7KbnIE76"]:root:not(.light) {
    --background: oklch(0.145 0.03 40);
    --foreground: oklch(0.985 0.0076 40);
    --card: oklch(0.205 0.03 40);
    --card-foreground: oklch(0.985 0.0076 40);
    --popover: oklch(0.205 0.03 40);
    --popover-foreground: oklch(0.985 0.0076 40);
    --primary: oklch(0.7 0.1908 25);
    --primary-foreground: oklch(0.145 0.03 40);
    --secondary: oklch(0.269 0.03 40);
    --secondary-foreground: oklch(0.985 0.0076 40);
    --muted: oklch(0.269 0.03 40);
    --muted-foreground: oklch(0.708 0.03 40);
    --accent: oklch(0.3 0.05 205);
    --accent-foreground: oklch(0.985 0.0076 40);
    --destructive: oklch(0.704 0.1877 22.22);
    --destructive-foreground: oklch(0.145 0.03 40);
    --border: oklch(1 0 0 / 10%);
    --input: oklch(1 0 0 / 15%);
    --ring: oklch(0.6 0.16 25);
    --chart-1: oklch(0.505 0.17 25);
    --chart-2: oklch(0.5 0.1323 50);
    --chart-3: oklch(0.5 0.1056 75);
    --chart-4: oklch(0.505 0.17 0);
    --chart-5: oklch(0.505 0.17 340);
    --sidebar: oklch(0.205 0.03 40);
    --sidebar-foreground: oklch(0.985 0.0076 40);
    --sidebar-primary: oklch(0.7 0.1908 25);
    --sidebar-primary-foreground: oklch(0.145 0.03 40);
    --sidebar-accent: oklch(0.269 0.03 40);
    --sidebar-accent-foreground: oklch(0.985 0.0076 40);
    --sidebar-border: oklch(1 0 0 / 10%);
    --sidebar-ring: oklch(0.6 0.16 25);
  }
}
```

</details>
<!-- end:preset-css -->

The full guide, with fonts and run-time switching: [docs/theming.md](docs/theming.md). How presets work:
[docs/design-system.md](docs/design-system.md).

## Tooling

### make help

Every check is a make verb. CI runs the same verbs.

<!-- generated:make-help -->

```text
Usage: make <words> [VAR=value]   (joined names such as check-full work too)
  help           Show this help

Build
  build          Build the package (tsc + CSS) to packages/polymorph/dist
  run            Start Storybook (dev mode)
  clean          Remove build and test output

Quality
  fmt            Format files
  fmt check      Fail if a file needs formatting
  lint           oxfmt check, oxlint, the class lint (pnpm lint) and typos
  typecheck      tsc in every workspace package

Tests
  test           Unit tests with coverage (vitest)
  fuzz           Property tests (fast-check): 20000 runs, random seed
  mutants        Mutation testing (StrykerJS); the first full run takes about 20 min
  sandbox        Build the sandbox app (it imports the package source)
  bundle         Tree-shaking and size budget per entry
  bench          Benchmarks (size, SSR, browser, memory, profiles) in a capped CPU scope; report in tools/bench/report
  package        publint and are-the-types-wrong on the package
  knip           Unused files, exports and dependencies
  smoke          Install the package into fresh Vite and Next.js apps
  storybook      Build the static Storybook that the browser tests load
  e2e            Build Storybook, then the Playwright device matrix and presets
  e2e run        The browser tests on the current Storybook build (ARGS= for Playwright)
  sweep          Build Storybook, then every story at every 40px from 320 to 3840
  test make      The sentence goals of this Makefile (dry runs, seconds)

Docs
  docs           Regenerate packages/polymorph/src/components/_index.md from the bundle sizes
  readme         Rewrite the generated blocks of README.md
  pictures       Copy the changed component pictures from this branch's last CI run to e2e/pictures (then look at the diff)
  screenshots    Build Storybook, then write the README images to docs/images/

Measure
  times          Time each check piece alone (TIMED=...)
  ci times       CI job times from gh; ARGS="e2e|weights ..." for Playwright reports

Audit
  audit          Advisories: moderate and above in shipped dependencies, high and above in all

Aggregate
  quick          No-build checks
  check          Merge gate: quick, lint, typecheck, test, sandbox, build, bundle, package, knip
  check full     check plus smoke, e2e and fuzz
  fix            Apply every automatic fix

Clearer names (the short names stay)
  check format   Same as fmt check
  check types    Same as typecheck
  check unused   Same as knip
  test browsers  Same as e2e: Storybook in real browsers (slow)
  test install   Same as smoke

Housekeeping
  prune          Prune worktrees; delete local branches merged into main
```

<!-- end:make-help -->

### Storybook

<img src="docs/images/storybook-parity-board.png" width="720" alt="Storybook parity board: one story in Pixel 8, iPhone 15 and 1440p frames side by side">

The toolbar picks the preset and light or dark mode. The parity board shows one story in Pixel 8, iPhone 15 and 1440p frames side by side. Review always sees phone and large screen together.

`pnpm storybook` and `make run` (dev mode) load react-scan. It highlights components that re-render. It is not in the static Storybook build or in the package.

### Bundle size

"Adds" is the gzip size an entry adds to an app that has React and tailwind-merge. "Total" counts tailwind-merge too.

<details>
<summary>Size and budget of each entry</summary>

<!-- generated:bundle -->

| Entry              | Own code (gzip B) | Budget | Adds   | Total incl. tailwind-merge | Modules |
| ------------------ | ----------------- | ------ | ------ | -------------------------- | ------- |
| app-shell          | 2838              | 3000   | 2838   | 13114                      | 8       |
| button             | 2468              | 2600   | 2468   | 12714                      | 8       |
| icon               | 1624              | 1750   | 1624   | 11951                      | 36      |
| provider           | 333               | 450    | 510    | 510                        | 8       |
| theme-scope        | 9650              | 10150  | 9650   | 9650                       | 16      |
| static-theme-scope | 363               | 500    | 363    | 363                        | 2       |
| preset-decode      | 1931              | 2050   | 1931   | 1931                       | 4       |
| lucide-adapter     | 517               | 650    | 3832   | 3832                       | 42      |
| label              | 595               | 700    | 595    | 10831                      | 5       |
| input              | 816               | 950    | 816    | 11041                      | 6       |
| otp-input          | 1210              | 1350   | 1210   | 11427                      | 8       |
| textarea           | 779               | 900    | 779    | 11002                      | 6       |
| native-select      | 2027              | 2150   | 2027   | 12228                      | 12      |
| field              | 2350              | 2500   | 2350   | 12525                      | 10      |
| field-props        | 304               | 450    | 304    | 304                        | 2       |
| input-group        | 3732              | 3950   | 3732   | 13940                      | 14      |
| file-drop          | 1230              | 1350   | 1230   | 11465                      | 6       |
| number-input       | 4422              | 4650   | 4422   | 14583                      | 21      |
| color-input        | 3064              | 3250   | 3064   | 13256                      | 12      |
| password-input     | 4467              | 4750   | 4467   | 14663                      | 21      |
| checkbox           | 1198              | 1300   | 8017   | 18255                      | 28      |
| radio-group        | 869               | 1000   | 12780  | 23001                      | 26      |
| switch             | 902               | 1050   | 6636   | 16864                      | 20      |
| slider             | 1107              | 1250   | 13679  | 23881                      | 22      |
| copy-button        | 3228              | 3400   | 3228   | 13467                      | 17      |
| map-frame          | 3993              | 4200   | 51009  | 61208                      | 15      |
| toggle             | 1873              | 2000   | 5207   | 15431                      | 19      |
| toggle-group       | 2240              | 2400   | 11801  | 22029                      | 28      |
| button-group       | 2637              | 2800   | 4586   | 15054                      | 15      |
| layout             | 2781              | 2950   | 2781   | 12935                      | 23      |
| description-list   | 784               | 900    | 784    | 11026                      | 6       |
| scroll-area        | 699               | 850    | 699    | 10930                      | 6       |
| aspect-ratio       | 613               | 750    | 613    | 10860                      | 5       |
| separator          | 626               | 750    | 626    | 10861                      | 5       |
| skeleton           | 561               | 700    | 561    | 10816                      | 5       |
| kbd                | 710               | 850    | 710    | 10941                      | 5       |
| badge              | 2455              | 2600   | 2455   | 12712                      | 8       |
| tag                | 2059              | 2200   | 2059   | 12262                      | 11      |
| tags-input         | 3648              | 3850   | 3648   | 13830                      | 17      |
| spinner            | 856               | 1000   | 856    | 11115                      | 9       |
| dialog             | 3181              | 3350   | 19419  | 29726                      | 60      |
| command            | 7452              | 7850   | 23412  | 33684                      | 73      |
| alert-dialog       | 2890              | 3050   | 19779  | 30015                      | 55      |
| sheet              | 3131              | 3300   | 19432  | 29720                      | 59      |
| drag-handle        | 1829              | 1950   | 5067   | 15318                      | 17      |
| popover            | 1732              | 1850   | 29150  | 39386                      | 58      |
| combobox           | 5455              | 5750   | 32739  | 42946                      | 77      |
| multi-select       | 6158              | 6500   | 33517  | 43725                      | 80      |
| tooltip            | 2114              | 2250   | 24781  | 35059                      | 37      |
| context-menu       | 2132              | 2250   | 36404  | 46677                      | 62      |
| dropdown-menu      | 2128              | 2250   | 36283  | 46570                      | 63      |
| toaster            | 1901              | 2050   | 11842  | 21991                      | 11      |
| card               | 1107              | 1250   | 1107   | 11321                      | 5       |
| item               | 2956              | 3150   | 2956   | 13190                      | 8       |
| ordered-list       | 3723              | 3950   | 3723   | 13904                      | 19      |
| tree               | 2273              | 2400   | 2273   | 12515                      | 15      |
| splitter           | 1885              | 2000   | 1885   | 12084                      | 13      |
| avatar             | 718               | 850    | 4355   | 14576                      | 15      |
| alert              | 1599              | 1700   | 1599   | 11813                      | 7       |
| empty              | 1693              | 1800   | 1693   | 11898                      | 7       |
| password-strength  | 759               | 900    | 759    | 11019                      | 5       |
| steps              | 2067              | 2200   | 2067   | 12304                      | 10      |
| meter              | 726               | 850    | 726    | 10969                      | 5       |
| radial-meter       | 1552              | 1700   | 1552   | 11737                      | 7       |
| progress           | 870               | 1000   | 870    | 11114                      | 5       |
| relative-time      | 851               | 1000   | 851    | 11110                      | 5       |
| freshness          | 1537              | 1650   | 1537   | 11810                      | 7       |
| table              | 1296              | 1400   | 1296   | 11502                      | 5       |
| table-sort         | 2182              | 2300   | 2182   | 12374                      | 13      |
| table-select       | 1446              | 1550   | 8256   | 18480                      | 30      |
| tabs               | 1045              | 1150   | 11576  | 21788                      | 25      |
| heading            | 2155              | 2300   | 2155   | 12444                      | 8       |
| container          | 447               | 550    | 447    | 10715                      | 4       |
| dated-list         | 1758              | 1900   | 1758   | 12014                      | 6       |
| pane               | 716               | 850    | 716    | 10969                      | 5       |
| heatmap-calendar   | 916               | 1050   | 916    | 11157                      | 5       |
| calendar           | 3878              | 4100   | 4293   | 14490                      | 26      |
| date-picker        | 6796              | 7100   | 34323  | 44587                      | 85      |
| date-range-picker  | 6839              | 7150   | 34385  | 44651                      | 85      |
| month-view         | 3824              | 4050   | 4093   | 14326                      | 15      |
| status-bar         | 1700              | 1800   | 1700   | 11932                      | 6       |
| eyebrow            | 1380              | 1500   | 1380   | 11653                      | 6       |
| section            | 1668              | 1800   | 1668   | 11902                      | 7       |
| prose              | 890               | 1000   | 890    | 11133                      | 5       |
| code-block         | 641               | 750    | 641    | 10879                      | 5       |
| stat               | 836               | 950    | 836    | 11075                      | 5       |
| sparkline          | 1738              | 1850   | 1738   | 11987                      | 7       |
| status             | 883               | 1000   | 883    | 11117                      | 6       |
| time-series        | 4366              | 4600   | 4366   | 14529                      | 9       |
| bar-chart          | 3416              | 3600   | 3416   | 13600                      | 11      |
| tile-grid          | 632               | 750    | 632    | 10867                      | 6       |
| rating             | 990               | 1100   | 990    | 11253                      | 5       |
| price              | 638               | 750    | 638    | 10885                      | 5       |
| breadcrumb         | 2158              | 2300   | 2158   | 12383                      | 12      |
| pagination         | 3682              | 3900   | 3682   | 13921                      | 17      |
| site-footer        | 589               | 700    | 589    | 10831                      | 5       |
| site-header        | 3375              | 3550   | 3375   | 13582                      | 13      |
| site-header-sheet  | 4565              | 4800   | 20811  | 31069                      | 64      |
| accordion          | 1409              | 1550   | 11445  | 21673                      | 30      |
| helpers            | 1890              | 2000   | 1890   | 12138                      | 5       |
| everything         | 59509             | 62850  | 127857 | 138306                     | 321     |

<!-- end:bundle -->

</details>

The budgets live in `tools/bundle/rules.ts`. `make bundle` fails when an entry goes over its budget.

### CI

```mermaid
flowchart LR
  subgraph ci["ci.yml (each PR and push)"]
    changes[Changed files] --> lint[Lint]
    changes --> types[Types]
    changes --> test["Test, one job per import"]
    changes --> build[Build and size]
    changes --> speed[Speed]
    changes --> smoke[Install in new apps]
    changes --> storybook[Storybook]
    lint & types & test & build & speed & smoke & storybook --> passed[ci-passed]
  end
  subgraph sb["storybook.yml"]
    sbuild[Build] --> browsers["Phone, iPhone, desktop"]
    browsers --> pages["GitHub Pages (main)"]
  end
```

`ci-passed` is the one required check. It fails when a job before it fails. A docs-only PR skips the other jobs.
Each job runs one `pnpm` script; `make check` runs the same scripts locally. `nightly.yml` (weekly) runs the Storybook
workflow with every device, preset and width.

## Links

- Storybook: <https://0mega24.github.io/polymorph/> (rebuilt on each push to `main`), or locally `make run` (or
  `pnpm storybook`), then <http://localhost:6006>.
- Known issues: [docs/known-issues.md](docs/known-issues.md).
- Browser tests: [e2e/CONTEXT.md](e2e/CONTEXT.md).
- Contributing, checks and code limits: [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[Apache-2.0](LICENSE). Parts derived from shadcn/ui keep their MIT notice in [NOTICE](NOTICE).
