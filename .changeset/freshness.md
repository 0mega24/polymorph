---
"@omega24/polymorph": minor
---

New `Freshness`: says how fresh live data is ("Live", "Updated · 4 seconds ago", "Stale · 3 minutes ago",
"Reconnecting…"). It turns `signal` when the data is older than `staleAfter` and re-renders only when its text changes.
