# packages/polymorph - the published package

One job: build `@omega24/polymorph` (components, provider, icons, preset engine, theme CSS, CLI) from `src/` and
`styles/` into `dist/`.

## Inputs

- Working (this change): the files you change under `src/` or `styles/`; `src/index.ts` (the public API);
  `package.json` (`exports`, `files`, `sideEffects`, `bin`).
- Reference (every change): `../../CONTRIBUTING.md` (limits, import rules), `README.md` (the npm page),
  `tsconfig.build.json`.
- Reference (CSS or theme): `../../docs/design-system.md`.

Do NOT load: `dist/`, `coverage/`, `src/preset/__snapshots__/`, `styles/default-preset.css` (generated), every
component folder (open only the one you change).

## Process

1. Components: follow `src/components/CONTEXT.md`. Preset engine: follow `src/preset/CONTEXT.md`.
2. Provider (`src/provider/`), hooks, icons (`src/icons/`, adapters per icon library), CLI (`src/cli/`): change
   the file, add or update its `*.test.ts(x)` beside it.
3. A new public part: export it from `src/index.ts` (core) or its group (`src/<group>/index.ts`). A new group also needs
   an `exports` subpath in `package.json`; the source paths in `../../tsconfig.base.json` find it. Then add a
   bundle entry (see `../../tools/bundle/CONTEXT.md`).
4. Mark a file `"use client"` only when it uses state, effects, context or Radix.
5. Do not change the build (`tsc`, per-file ESM), `sideEffects` or the exports shape without the owner.

## Outputs

- `dist/` (via `make build`), the npm package (`dist`, `styles`).

## Check

`make check-full` (the package lint, smoke install and e2e are what prove an export or CLI change).
