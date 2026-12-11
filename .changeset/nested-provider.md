---
"@omega24/polymorph": patch
---

A nested `PolymorphProvider` keeps the parent's `icons` and `dir` when it does not set them. A provider below a
provider without `components` no longer sets the app-wide defaults.
