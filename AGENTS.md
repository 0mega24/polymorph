# Polymorph: agent entry

A pnpm monorepo that ships one npm package, `@omega24/polymorph` (React components on Radix, a preset theme
engine, Tailwind CSS v4). This file only routes. Structure follows ICM (Interpretable Context Methodology):
routing in `AGENTS.md` and `CONTEXT.md`, content in the folders and `docs/`.

## Where things live

Folder map, make verbs, factory vs product: [CONTEXT.md](CONTEXT.md).

## Route by task

| Task                                               | Read first                                                                                   | Check             |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------- |
| Add or change a component                          | [packages/polymorph/src/components/CONTEXT.md](packages/polymorph/src/components/CONTEXT.md) | `make check`      |
| Change the preset engine or theme CSS              | [packages/polymorph/src/preset/CONTEXT.md](packages/polymorph/src/preset/CONTEXT.md)         | `make check`      |
| Change the package (exports, CLI, provider, build) | [packages/polymorph/CONTEXT.md](packages/polymorph/CONTEXT.md)                               | `make check-full` |
| Write or fix a story                               | [apps/docs/CONTEXT.md](apps/docs/CONTEXT.md)                                                 | `make e2e`        |
| Work on the demo app or look lab                   | [apps/sandbox/CONTEXT.md](apps/sandbox/CONTEXT.md)                                           | `make typecheck`  |
| Bundle size or tree-shaking                        | [tools/bundle/CONTEXT.md](tools/bundle/CONTEXT.md)                                           | `make bundle`     |
| Benchmarks, floor fixtures                         | [tools/bench/CONTEXT.md](tools/bench/CONTEXT.md)                                             | `make bench`      |
| Install test in fresh apps                         | [tools/smoke/CONTEXT.md](tools/smoke/CONTEXT.md)                                             | `make smoke`      |
| Browser tests (device matrix, sweep)               | [e2e/CONTEXT.md](e2e/CONTEXT.md)                                                             | `make e2e`        |
| Goals, targets, what is next                       | [docs/roadmap.md](docs/roadmap.md), `bd ready`                                               | —                 |
| Why it is like this                                | [spec/decisions/](spec/decisions)                                                            | —                 |
| Code rules, limits, checks                         | [CONTRIBUTING.md](CONTRIBUTING.md)                                                           | —                 |
| A gotcha                                           | [docs/known-issues.md](docs/known-issues.md)                                                 | —                 |

## Build and test

Dev shell: `nix develop` (Node, pnpm, Playwright browsers); every `make` target enters it by itself.
Make verbs and folder map: [CONTEXT.md](CONTEXT.md).

## Rules for this repo

A change is done when the check in its folder's `CONTEXT.md` passes. Do not loosen a rule to pass it.
