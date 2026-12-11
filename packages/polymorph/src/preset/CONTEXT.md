# packages/polymorph/src/preset - preset code to CSS

One job: encode and decode preset codes and turn a config into CSS variables, as pure functions
(public as `@omega24/polymorph/preset`).

## Inputs

- Working (this change): the module you change (`codec.ts`, `fields.ts`, `look-fields.ts`, `css.ts`,
  `palette*.ts`, `shape*.ts`, `type.ts`, `fonts.ts`, `apply.ts`) and its `*.test.ts`.
- Reference (every change): `../../../../docs/design-system.md` (sections "How it works", "The three look axes",
  "Make a custom theme").
- Reference (only when a CSS variable is added or renamed): `../../styles/theme.css` (the Tailwind names the
  variables feed).
- Reference (output change): `__snapshots__/` (open only the snapshot a test names).

Do NOT load: `../components/`, `../../styles/default-preset.css` (generated), all snapshots at once.

## Process

1. Never change what an existing code decodes to: `a` codes and `b` codes keep their CSS. New fields go in a new
   code version or as optional fields that do not change old output.
2. Keep the modules pure (no DOM except `apply.ts`).
3. Change the code and its tests. A snapshot diff must be intended; update it with
   `pnpm --filter @omega24/polymorph exec vitest run -u` only after you read the diff.
4. If `DEFAULT_CONFIG` output changed, run `pnpm --filter @omega24/polymorph gen:css`.
5. Contrast targets: text pairs must stay at WCAG AA (AAA with high contrast); the tests enforce it.

## Outputs

- The changed modules, tests and snapshots; `styles/default-preset.css` when the default changed.

## Check

`make check` (unit tests incl. snapshots and contrast, bundle budget for the preset entry).
