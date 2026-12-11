---
"@omega24/polymorph": minor
---

The scroll containers of Table and CodeBlock are named regions (`role="region"`). Table takes a required
`scrollLabel` (the region's name; `aria-label` still names the `<table>`). CodeBlock requires `aria-label` or
`aria-labelledby`. New type export: `CodeBlockProps`.
