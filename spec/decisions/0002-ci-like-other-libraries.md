# 0002: CI works like that of other component libraries

2026-12-30, accepted.

**Decision.** CI uses `pnpm/action-setup` and `actions/setup-node` with the pnpm cache, and Playwright's own browser
install, as Radix, Chakra, shadcn and Base UI do. Each import has its own test job. Storybook is a workflow of its own:
one build, browser tests in parallel, then the deploy. Nix stays the local dev shell.

**Why.** Every job restored 1.3 GB of Nix store, most of it browsers it did not use.

**Cost.** The browsers in CI and in the dev shell are different builds, so pictures are compared in CI only.
