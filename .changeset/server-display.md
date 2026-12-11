---
"@omega24/polymorph": minor
---

20 display components (Card, Badge, Heading, Alert, Table, …) are server components: no client JavaScript in a
Next.js app. They read app-wide defaults from the new `setComponentDefaults` (the root `PolymorphProvider` calls
it). Spinner and NativeSelect read them too. A nested `PolymorphProvider components` no longer changes these
22 components.
