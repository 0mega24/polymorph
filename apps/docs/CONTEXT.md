# apps/docs - Storybook

One job: show every component variant as a story; the static build is what e2e tests.

## Inputs

- Working (this change): `stories/<name>.stories.tsx`.
- Reference (every change): `.storybook/preview.tsx` (toolbar: preset, theme), `.storybook/parity-board.tsx`,
  `../../e2e/presets.ts` (the 12 presets), `../../e2e/devices.ts` (viewports).
- Example: a sibling story of the same kind, for example `stories/button.stories.tsx`.

Do NOT load: `storybook-static/`, other stories, the component source beyond the one under test.

## Process

1. One file per component group; stories for every variant, long content and RTL. Composition examples
   (`examples.stories.tsx`) are stories too; `storybook.yml` tests the build and publishes it on GitHub Pages.
2. Story ids come from the title and export names; e2e runs every story, so a new story is tested at once.
3. Run `make run` to view (port 6006); `pnpm build-storybook` writes `storybook-static/`.
4. `stories/theming.stories.tsx` feeds the README: its `// #region readme:<name>` parts become the code blocks (`make
   readme`) and its stories become the theming images (`make screenshots`). Keep each region plain user code.

## Outputs

- Stories; `storybook-static/` (product, git-ignored).

## Check

`make e2e` (every story on every device profile, plus the presets).
