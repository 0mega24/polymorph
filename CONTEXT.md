# Polymorph: the map

The flow in one line: write a component or preset change, show it in a story, then the checks prove it (unit,
bundle, install, browsers) before it ships as `@omega24/polymorph`.

## Folders

| Folder                              | Job                                             | Contract                                                   |
| ----------------------------------- | ----------------------------------------------- | ---------------------------------------------------------- |
| `packages/polymorph`                | the published package: source, theme CSS, CLI   | [CONTEXT.md](packages/polymorph/CONTEXT.md)                |
| `packages/polymorph/src/components` | one folder per component group                  | [CONTEXT.md](packages/polymorph/src/components/CONTEXT.md) |
| `packages/polymorph/src/preset`     | preset code → CSS variables (pure)              | [CONTEXT.md](packages/polymorph/src/preset/CONTEXT.md)     |
| `apps/docs`                         | Storybook: every story, the e2e test subject    | [CONTEXT.md](apps/docs/CONTEXT.md)                         |
| `apps/sandbox`                      | demo app (Atlas) and the look lab               | [CONTEXT.md](apps/sandbox/CONTEXT.md)                      |
| `tools/bundle`                      | tree-shaking and gzip budget per entry          | [CONTEXT.md](tools/bundle/CONTEXT.md)                      |
| `tools/bench`                       | size, speed and memory against a floor          | [CONTEXT.md](tools/bench/CONTEXT.md)                       |
| `tools/smoke`                       | install the packed package into fresh apps      | [CONTEXT.md](tools/smoke/CONTEXT.md)                       |
| `e2e`                               | Playwright: device matrix, presets, width sweep | [CONTEXT.md](e2e/CONTEXT.md)                               |
| `docs`                              | user guides, design docs, known issues          | —                                                          |

## Make verbs

Run from the root; each target enters the nix dev shell when needed. `make` lists them all.
Goals read as one sentence: `make check full` runs `check-full`, `make fmt check` runs `fmt-check` (the joined names
work too). Clearer names: `make check format`, `make check types`, `make check unused`, `make test browsers` (e2e),
`make test install` (smoke). `make test make` checks the sentences.

| Verb                                     | Does                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------- |
| `make build`                             | build the package to `packages/polymorph/dist`                                  |
| `make test`                              | unit tests with coverage                                                        |
| `make fuzz`                              | property tests (fast-check) with 20000 runs and a random seed                   |
| `make lint` / `make typecheck`           | oxfmt check, oxlint, class lint, typos / tsc in every workspace package         |
| `make bench`                             | benchmarks vs a floor: size, SSR, browser, memory, profiles (not in `check`)    |
| `make mutants`                           | mutation testing (StrykerJS), incremental; report in `reports/mutation/`        |
| `make fmt` / `make fmt-check`            | format / check format                                                           |
| `make quick`                             | format check only, seconds                                                      |
| `make check`                             | merge gate and CI: quick, lint, typecheck, test, sandbox, bundle, package, knip |
| `make check static` / `make check tests` | the two halves of check, one CI job each                                        |
| `make check-full`                        | check + smoke, e2e, fuzz                                                        |
| `make audit`                             | `pnpm audit`: moderate+ in shipped dependencies, high+ in all                   |
| `make times` / `make ci-times`           | time each check piece alone / CI job and step times from `gh`                   |
| `make sweep`                             | width sweep: every story at every 40px (nightly)                                |
| `make screenshots`                       | write the README images to `docs/images/` (committed; look at each change)      |
| `make docs`                              | rebuild `packages/polymorph/src/components/_index.md` (runs the bundle check)   |
| `make readme`                            | rewrite the generated blocks of `README.md`                                     |
| `make run`                               | Storybook on port 6006                                                          |
| `make clean`                             | remove build and test output                                                    |

## Factory vs product

Factory (stable rules, read before a change, change rarely): [CONTRIBUTING.md](CONTRIBUTING.md),
[docs/design-system.md](docs/design-system.md), [docs/layout-and-colour.md](docs/layout-and-colour.md),
[docs/known-issues.md](docs/known-issues.md), `.oxlintrc.json`, `.oxfmtrc.json`, `tsconfig.base.json`,
the budgets in `tools/bundle/rules.ts`, the profiles in `e2e/devices.ts`.

Product (generated each run, never edited, git-ignored): `packages/polymorph/dist`, `apps/docs/storybook-static`,
`tools/bundle/report`, `tools/bench/{results,report}`, `packages/polymorph/coverage`, `e2e/test-results`, `e2e/playwright-report`.

Status is what exists: a change is done when its folder's check passes on the current tree.
