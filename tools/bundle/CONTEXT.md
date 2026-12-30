# tools/bundle - tree-shaking and size budgets

One job: bundle each public entry against the built package and fail on a forbidden module or an over-budget
gzip size.

## Inputs

- Working (this change): `entries/<name>.ts`, the budget rows in `rules.ts`.
- Reference (every change): `check.ts` header (rules), `rules.ts` (forbidden modules), `../../packages/polymorph/src/index.ts`.

Do NOT load: `report/` (product; open `report/index.html` in a browser only to read a treemap), `node_modules/`.

## Process

1. A new public import gets `entries/<name>.ts` that imports only it, and a budget row in `rules.ts`.
2. A budget limits Polymorph's own code, npm packages external, so a dependency update cannot fail it; the total
   cap limits the whole bundle. Set it to the measured size plus 5% (at least 100 B). It is a ceiling, not a target: never raise one to pass; find what grew in the treemap first. A raise
   needs the owner and a reason in the commit.
3. Run after a build: `make bundle` (builds first).

## Outputs

- `report/<entry>.html` treemaps and `report/index.html` (git-ignored); a size table on stdout.

## Check

`make bundle`.
