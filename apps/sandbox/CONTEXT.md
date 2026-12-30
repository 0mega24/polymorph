# apps/sandbox - demo app and look lab

One job: a real app (Atlas) and the look lab (`/look-lab`) built only from the public package, to try looks and
layouts at full size.

## Inputs

- Working (this change): `src/` (the screen or look-lab page you change).
- Reference (every change): `src/main.tsx` (routing), `../../docs/layout-and-colour.md`.

Do NOT load: `../../packages/polymorph/src/` (use the public API only), `node_modules/`.

## Process

1. Import only from `@omega24/polymorph` and its public subpaths.
2. A gap found here (a missing variant, a workaround) is a library change: fix it in the package, then remove the
   workaround.
3. Run with `pnpm sandbox` (Vite dev server).

## Outputs

- Atlas, built to `apps/docs/storybook-static/atlas` by `pnpm build-storybook`, beside Storybook. `e2e/atlas.spec.ts` tests it.

## Check

`make typecheck`.
