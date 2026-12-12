---
"@omega24/polymorph": minor
---

Separator, AspectRatio, Label and Progress are native HTML and CSS, without Radix, and server-safe (no
`"use client"`). The same props work, except `asChild`, which these four no longer take. AspectRatio uses CSS
`aspect-ratio`; Progress keeps `role="progressbar"`, `data-state` and `getValueLabel`. They read the app-wide
defaults only: a nested `PolymorphProvider components` no longer changes them. New type export: `ProgressProps`.
