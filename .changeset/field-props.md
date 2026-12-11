---
"@omega24/polymorph": minor
---

New `fieldProps(id, { description, error })`: the `htmlFor`, `id`, `aria-describedby` and `aria-invalid` of a label,
a control, a description and an error, from one id. A `Field` also turns destructive when a descendant has
`aria-invalid="true"`.
