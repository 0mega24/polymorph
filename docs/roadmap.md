# Roadmap

## What Polymorph is for

One React component library that covers a whole product: forms, overlays, dates, charts, workspaces and marketing pages.
It works as well under a thumb as under a mouse, and one short code changes its whole look.

1. **Breadth without weight.** A core import, and specialised imports named for what they are. You pay for what you import.
2. **One code, every look.** Colour, shape, density, type and motion come from one preset code, and text stays readable
   (WCAG AA) under every code.
3. **Phone and desktop alike.** Every part is tested on a phone, an iPhone and a large screen.

4. **Server first.** A part without interaction runs as a server component.

Not goals: a CSS-in-JS runtime, support for React 18 or Tailwind 3, a design tool.

## Targets

A target without a check is a wish, so each one names the check that fails.

| What           | Target                                                   | Check                                     |
| -------------- | -------------------------------------------------------- | ----------------------------------------- |
| Size           | each entry within its gzip budget (our code, +5%)        | `pnpm bundle`, `tools/bundle/rules.ts`    |
| Speed          | each part within its limit against a minimal version     | `pnpm --filter bench gate`                |
| Re-renders     | each action within its render count                      | `render-counts-*.test.tsx`                |
| Look           | no picture of a component changes unseen                 | Pictures job, `e2e/pictures/`             |
| Layout         | no overflow and 44 px touch targets, 320 px to 4K        | Storybook jobs; the full matrix is weekly |
| Accessibility  | no axe violation; AA contrast in 12 presets              | Storybook jobs, `presets.spec.ts`         |
| Tests          | 95% of lines, 90% of branches, in each import on its own | `PART_GROUP=<name>` test jobs             |
| Local feedback | commit hook under 10 s, `make check` under 1 min         | `make times`                              |
| CI             | a PR under 2 min in total                                | `make ci-times`                           |

## Next

Work is tracked in `bd` (`bd ready`). In order:

1. 0.1.0 on npm. The release workflow is ready; a person starts it.
2. Speed: `dropdown-menu`, `tabs` and `dialog` update 4 to 10 times slower than their floor.
3. Fewer class-string tests: a picture or a behaviour test says more.
