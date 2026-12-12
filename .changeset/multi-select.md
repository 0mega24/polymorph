---
"@omega24/polymorph": minor
---

New `MultiSelect`: a searchable select for many values, built on the `Combobox` parts. The chosen values show as chips
with a remove button; a pick toggles its value and keeps the list open, and Backspace in an empty query removes the
last chip. The value is a controlled `string[]` (`value`, `onValueChange`); `name` posts one hidden input per value.
