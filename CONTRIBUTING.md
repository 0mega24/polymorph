# Contributing

Everything below is enforced by tooling. If a check fails, fix the code; don't loosen the rule. A rule may only be switched off in `.oxlintrc.json` with a comment saying why, and a single line only with `// oxlint-disable-next-line <rule> -- <reason>`.

## Contributing from a fork

1. Fork the repository, then make a branch for your change.
2. Use `nix develop`, or run the `make` verbs: each one enters the dev shell by itself.
3. Run `make check` before you open a PR. It is the same gate as CI.
4. CI runs on GitHub-hosted runners, also for PRs from forks. `ci-passed` is the required check.
   It includes the browser tests on a phone, an iPhone and a desktop.

The component gallery is on [Storybook](https://0mega24.github.io/polymorph/).

## Checks

| Command                          | What it enforces                                                                                                                                                                            | Where it runs                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `pnpm lint`                      | oxfmt formatting (imports, Tailwind classes and `package.json` sorted); oxlint with every category on and type-aware rules; Tailwind rules (logical properties only, no hover-only reveals) | pre-commit, CI               |
| `pnpm typecheck`                 | TypeScript 7, `strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature`, target ES2025                                                       | pre-commit, CI               |
| `pnpm test`                      | Unit tests; coverage ≥ 95% lines/functions/statements, ≥ 90% branches                                                                                                                       | pre-commit, CI               |
| `pnpm check:package`             | publint + are-the-types-wrong on the packed package                                                                                                                                         | CI                           |
| `pnpm knip`                      | No unused files, exports or dependencies                                                                                                                                                    | CI                           |
| `pnpm bundle`                    | Tree-shaking: each public import bundles alone, without forbidden modules, under a gzip budget. Treemaps in `tools/bundle/report/index.html`                                                | CI                           |
| `pnpm --filter bench gate`       | Speed: each part against a minimal version of it, timed in the same page; limits in `tools/bench/gate.ts`                                                                                   | CI                           |
| `pnpm e2e`                       | Every story on every device profile: overflow, tap-target size, iOS zoom; axe once per engine; 12 presets × light/dark                                                                      | CI (3 devices), weekly (all) |
| `pnpm smoke`                     | The packed library installs into fresh Vite and Next.js apps; `polymorph init`, type check and build pass                                                                                   | CI                           |
| `SWEEP=1 pnpm --filter e2e test` | Every story at every 40px from 320 to 3840                                                                                                                                                  | nightly                      |

## Limits (library source)

- File ≤ 200 lines, function ≤ 60 lines, complexity ≤ 10, nesting ≤ 3, ≤ 3 parameters, ≤ 15 statements, JSX depth ≤ 5, ≤ 12 imports per file.
- No import cycles.
- No Node built-ins, `console` or hard-coded UI text in `packages/polymorph/src` (the CLI folder excepted).
- No type assertions that narrow (`as X`); validate `unknown` instead.
- Named exports only. A file exports either components or non-components (recipes go in `*.styles.ts`, hooks/contexts in their own file).
- Relative imports name the file (`./button.tsx`); `tsc` rewrites them to `.js`.
- Classes: `variants` from `src/lib/variants.ts`, `cn` from `src/lib/cn.ts`. Never import `tailwind-variants`, `tailwind-merge` or `clsx` directly.
- Logical properties only (`ms-`, `pe-`, `start-`, `text-end`); anything revealed on hover must also reveal on focus or touch.
- Colours in arbitrary values use the theme variable (`var(--muted)`), never `var(--color-muted)`: that one is fixed at the page root.

## What good looks like

- **Look.** Use the theme's tokens for every colour, radius, gap and shadow; a fixed value breaks under some preset. Look
  at the part in light and dark, on a phone and at 1440p, and in the changed pictures of `e2e/pictures/`.
- **Speed.** Measure before and after (`pnpm --filter bench gate`); say both numbers in the PR. No state for what CSS can
  do, no effect for what an event can do.
- **Size.** Prefer the platform: a native input, `<details>`, CSS. A new dependency needs a reason in the PR.
- **Tests.** Test what a user or an app sees: roles, names, keyboard, callbacks. Do not test class strings; a picture does
  that. One test per behaviour.

## A new component

Start from a copy of `packages/polymorph/_templates/component/` (replace `name`/`Name`), then:

1. `src/components/<name>/<name>.styles.ts`: the `variants` recipe, exported as `<name>Variants`, when the part has variants. A part without variants keeps its classes in `<name>.tsx`, joined with `cn`.
2. `src/components/<name>/<name>.tsx`: the component(s), `"use client"` if interactive, `data-slot` on every part, `useDefaults("<Name>", props)` (interactive) or `getDefaults("<Name>", props)` (display, server-safe).
3. `src/components/<name>/<name>.test.tsx`: behaviour tests.
4. `apps/docs/stories/<name>.stories.tsx`: every variant, long content, and RTL.
5. Export from one public import: `src/index.ts` for a core part, else the group that says what it is (`src/{inputs,dates,charts,workspace,site}/index.ts`). A core part never imports a specialised one. Add a bundle entry in `tools/bundle/entries/` with a budget in `tools/bundle/rules.ts`.
6. Check it on the Storybook parity board (Pixel 8, iPhone 15, 1440p).

## Releasing

A change that users notice brings a changeset: `pnpm changeset`. A release is two steps, both started by a person:

1. `pnpm changeset version` in a PR. It sets the version and writes the changelog from the changesets.
2. After the merge, start the [Release workflow](.github/workflows/release.yml) on `main`. It publishes and tags.

npm must know the workflow first (package settings, "Trusted publisher": this repository, `release.yml`). npm allows that
only for a package that exists, so a maintainer publishes the very first version from a clean `main`:

```sh
npm login
pnpm build
pnpm --filter @omega24/polymorph publish --access public
```
