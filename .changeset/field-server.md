---
"@omega24/polymorph": minor
---

Field parts (Field, FieldContent, FieldLabel, FieldDescription, FieldError, FieldSet, FieldLegend, FieldGroup) are
server-safe (no `"use client"`). They read the app-wide defaults only: a nested `PolymorphProvider components` no
longer changes them.
