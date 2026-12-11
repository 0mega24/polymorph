# tools/smoke - install test

One job: install the packed package into fresh Vite and Next.js apps the way a user would, run
`polymorph init`, type-check and build, and confirm the classes and preset colours reach the CSS. Then install
the package as a pnpm git dependency at HEAD (`git-dep.ts`) and confirm the `prepare` script built `dist/`.

## Inputs

- Working (this change): `templates/vite/`, `templates/next/`, `check.ts`, `git-dep.ts` (commit first: it tests HEAD).
- Reference (every change): `check.ts` header, `../../packages/polymorph/README.md` (the install steps it proves).

Do NOT load: the temp app folders it creates, `node_modules/`.

## Process

1. Keep the templates minimal: what a user would write after reading the README.
2. A failure here is an install or export bug in the package; fix the package, not the template.
3. Needs network (npm registry) and a build: `make smoke` builds first.

## Outputs

- Pass/fail on stdout; nothing kept.

## Check

`make smoke`.
