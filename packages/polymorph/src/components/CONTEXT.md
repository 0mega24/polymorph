# packages/polymorph/src/components - one folder per component group

One job: hold each component group as `<name>/` with its recipe, component, and tests.

## Inputs

- Working (this change): `<name>/<name>.styles.ts`, `<name>/<name>.tsx`, `<name>/<name>.test.tsx`,
  `../../../../apps/docs/stories/<name>.stories.tsx`.
- Reference (every change): `../../../../CONTRIBUTING.md` (sections "Limits" and "A new component"),
  `../../../../docs/design-system.md` (section "Rules for component authors"), `../lib/variants.ts`, `../lib/cn.ts`,
  `../provider/defaults.ts` (`useDefaults`), `../provider/component-defaults.ts` (`getDefaults`).
- Example: one close sibling folder, for example `button/` (interactive) or `stack/` (server-safe layout).
- Template (new component): `../../_templates/component/` (copy, then replace `name`/`Name`).
- Index: `_index.md` (generated, one row per group; rebuild with `make docs`, never edit).

Do NOT load: other component folders you do not change, `../preset/` internals, `../../dist/`.

## Process

1. If the component exists, read its four files first. If it is new, copy the template and follow CONTRIBUTING.md "A new component".
2. A part with variants gets a `variants` recipe in `<name>.styles.ts`; a part without variants keeps its classes
   in `<name>.tsx`, joined with `cn`. Theme tokens only (no raw colours); logical properties.
   Variant words: `variant` is the look (`default`, `outline`, `ghost`, `destructive`, …), `size` is `sm`/`md`/`lg`,
   `tone` is the surface colour of a region (Section). Do not add synonyms (`intent`, `color`, `kind`); other
   axes take the name of the layout idea (`orientation`, `side`, `align`).
   A link part (its root is one link: BreadcrumbLink, AppShellNavItem, DatedRow, PaginationLink, StatusBarTab) takes
   `asChild` (through `../lib/slot.tsx`), so a router link can render it. A part that only holds links styled as
   buttons (TableSortHead: a header cell with two sort links) is not a link part and takes no `asChild`.
   Icons: `<Glyph name="x">{xGlyph}</Glyph>` with `../icons/builtin/x.tsx`, not `<Icon name>` (it bundles every glyph).
   `Glyph` reads the app-wide set (`setIcons`) and is server-safe; a client part uses `ContextGlyph` (same props),
   so a nested provider's icons reach it.
   Server-safe layout groups: static class maps in `<name>.styles.ts` joined with `cn`; the exported recipe is
   built from the maps and marked `/* @__PURE__ */`, so the components never bundle it.
3. `"use client"` only for state, effects, context (`useDefaults`) or Radix; layout primitives stay server-safe.
   A display component without state uses `getDefaults` (app-wide defaults, no context) and no `"use client"`.
   Defaults and icons never make a part a client part.
   Limit: a nested `PolymorphProvider components` or `icons` reaches only the components that read context.
4. Every part gets `data-slot`. Tests cover behaviour and each variant.
5. Export from `../index.ts` (core) or the group that says what the part is (`../{inputs,dates,charts,workspace,site}/index.ts`;
   `part-groups.test.ts` keeps core free of specialised parts); add the bundle entry and budget (see `../../../../tools/bundle/CONTEXT.md`).
6. Stories: every variant, long content, RTL.

## Outputs

- The component folder, its story, its export, its bundle entry; `_index.md` rebuilt with `make docs`.

## Check

`make check` (lint, typecheck, unit tests with coverage, bundle budget).
