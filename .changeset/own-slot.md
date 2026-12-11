---
"@omega24/polymorph": patch
---

`asChild` uses an own Slot with the same merge rules as Radix Slot. Components that use no Radix primitive
(Button, Badge, Heading, the layout primitives, …) no longer bundle `@radix-ui/react-slot`.
