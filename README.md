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

<img src="docs/images/atlas-board-desktop.png" alt="Atlas task board on desktop: columns of task cards, light on the left half and dark on the right half">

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

- 1183 unit tests.
- Coverage: 99.37% of lines, 95.9% of branches.
- Mutation score: 78.80% of 2222 mutants in the code that `stryker.config.json` mutates.
- 65 bundle entries, each under its gzip budget. `button` adds 2160 bytes.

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
  readme         Rewrite the generated blocks of README.md (needs make mutants once)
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

| Entry              | Adds (gzip B) | Budget | Total incl. tailwind-merge | Modules |
| ------------------ | ------------- | ------ | -------------------------- | ------- |
| app-shell          | 2525          | 2600   | 12811                      | 8       |
| button             | 2160          | 2180   | 12412                      | 8       |
| icon               | 1408          | 1450   | 11733                      | 33      |
| provider           | 510           | 540    | 510                        | 7       |
| theme-scope        | 9644          | 9940   | 9644                       | 16      |
| static-theme-scope | 363           | 380    | 363                        | 2       |
| preset-decode      | 1929          | 2000   | 1929                       | 4       |
| lucide-adapter     | 3605          | 4000   | 3605                       | 40      |
| label              | 2633          | 2950   | 12899                      | 10      |
| input              | 814           | 840    | 11057                      | 6       |
| textarea           | 778           | 810    | 11020                      | 6       |
| native-select      | 1725          | 1770   | 11952                      | 12      |
| field              | 4009          | 4110   | 14225                      | 15      |
| input-group        | 3425          | 3470   | 13648                      | 14      |
| checkbox           | 7553          | 7730   | 17812                      | 22      |
| radio-group        | 12411         | 14100  | 22673                      | 23      |
| switch             | 6220          | 7100   | 16470                      | 16      |
| slider             | 12178         | 13900  | 22416                      | 19      |
| toggle             | 4721          | 4840   | 14946                      | 16      |
| toggle-group       | 11305         | 11590  | 21542                      | 25      |
| button-group       | 4102          | 4200   | 14596                      | 13      |
| layout             | 2781          | 2870   | 12958                      | 23      |
| aspect-ratio       | 2569          | 2850   | 12840                      | 10      |
| separator          | 2702          | 3000   | 12955                      | 10      |
| skeleton           | 517           | 540    | 10787                      | 5       |
| kbd                | 710           | 740    | 10957                      | 5       |
| badge              | 2150          | 2220   | 12409                      | 8       |
| spinner            | 872           | 890    | 11153                      | 9       |
| dialog             | 17406         | 17920  | 27720                      | 54      |
| alert-dialog       | 17902         | 18400  | 28186                      | 52      |
| sheet              | 17338         | 17830  | 27647                      | 53      |
| popover            | 27473         | 28260  | 37759                      | 54      |
| tooltip            | 23788         | 24490  | 34042                      | 34      |
| dropdown-menu      | 34755         | 35770  | 45010                      | 60      |
| toaster            | 11573         | 11900  | 21765                      | 11      |
| card               | 1095          | 1130   | 11334                      | 5       |
| item               | 2651          | 2730   | 12898                      | 8       |
| ordered-list       | 3391          | 3470   | 13654                      | 17      |
| avatar             | 4169          | 4700   | 14423                      | 13      |
| alert              | 1288          | 1330   | 11521                      | 7       |
| empty              | 1378          | 1420   | 11598                      | 7       |
| progress           | 3989          | 4500   | 14259                      | 11      |
| table              | 1238          | 1250   | 11467                      | 5       |
| table-sort         | 1894          | 1960   | 12122                      | 13      |
| table-select       | 7786          | 7820   | 18037                      | 24      |
| tabs               | 11331         | 12900  | 21583                      | 22      |
| heading            | 1849          | 1910   | 12141                      | 8       |
| container          | 447           | 700    | 10729                      | 4       |
| dated-list         | 853           | 880    | 11107                      | 5       |
| eyebrow            | 1381          | 1430   | 11646                      | 6       |
| section            | 1356          | 1400   | 11606                      | 7       |
| prose              | 890           | 920    | 11148                      | 5       |
| code-block         | 633           | 660    | 10887                      | 5       |
| stat               | 833           | 860    | 11085                      | 5       |
| sparkline          | 908           | 940    | 11188                      | 5       |
| tile-grid          | 632           | 660    | 10886                      | 6       |
| rating             | 987           | 1020   | 11266                      | 5       |
| price              | 637           | 660    | 10897                      | 5       |
| breadcrumb         | 2191          | 2230   | 12436                      | 13      |
| pagination         | 3393          | 3500   | 13666                      | 17      |
| site-footer        | 589           | 610    | 10848                      | 5       |
| site-header        | 18883         | 19380  | 29439                      | 58      |
| accordion          | 11196         | 11480  | 21443                      | 25      |
| helpers            | 1579          | 1640   | 11836                      | 5       |
| everything         | 98295         | 99480  | 108928                     | 234     |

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
