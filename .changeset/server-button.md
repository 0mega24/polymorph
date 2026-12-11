---
"@omega24/polymorph": minor
---

Button, Item and AppShell (and their parts) are server components: no client JavaScript in a Next.js app. They read
app-wide defaults from `setComponentDefaults`. A nested `PolymorphProvider components` no longer changes them.
