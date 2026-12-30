# 0001: Full breadth, in a core and specialised imports

2026-12-30, accepted.

**Decision.** Polymorph keeps its full range of parts. The main import holds the core. Specialised parts live in imports
named for what they are: `inputs`, `dates`, `charts`, `workspace`, `site`, `map-frame`. They are built from core parts, and
a core part never imports a specialised one.

**Why.** Breadth is what the library competes on. A small core keeps the common import easy to learn and lets each group
be tested alone.

**Cost.** Moving a part between imports breaks its users. `part-groups.test.ts` guards the direction of imports.
