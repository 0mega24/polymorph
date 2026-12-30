# 0003: A limit is a measurement plus room, on our own code

2026-12-30, accepted.

**Decision.** Size budgets count only Polymorph's code, plus 5%. Speed is a ratio against a minimal hand-written version
timed in the same page, with room of 1.5 times. Render counts are maximums.

**Why.** Exact limits failed when a dependency changed by 20 bytes or got faster, so every update needed a person.
Milliseconds depend on the machine; a ratio does not.

**Cost.** A slow creep inside the room passes. Lower a limit after each speed-up.
