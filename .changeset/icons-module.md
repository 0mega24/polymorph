---
"@omega24/polymorph": minor
---

New export `setIcons`: the app-wide icon set as a module value, the same pattern as `setComponentDefaults`.
Breadcrumb, Spinner and NativeSelect are now server-safe (no `"use client"`). They read the app-wide icons and
defaults only: a nested `PolymorphProvider` with `icons` or `components` no longer changes them. The root provider
with `icons` calls `setIcons`.
