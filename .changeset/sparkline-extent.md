---
"@omega24/polymorph": patch
---

`Sparkline` draws long series (200,000 points) without a stack overflow, and treats `NaN` and `Infinity` in
`points`, `band` and `threshold` as missed samples, so one bad value no longer breaks the whole line.
