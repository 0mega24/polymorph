---
"@omega24/polymorph": minor
---

Recipes use an own variant helper instead of `tailwind-variants` (about 5.9 KB gzip less in an app). Calls stay
the same; `extend` and the `tailwind-variants` recipe fields and types are removed. See "Migration" in the README.
