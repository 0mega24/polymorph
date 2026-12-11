---
"@omega24/polymorph": minor
---

New Pagination parts. Each page is a link with `aria-current` on the current page, so they render on the server
with no client JavaScript. `paginationRange(page, count)` gives the pages and gaps to show. `PaginationControl` keeps
the page in client state (`page`, `defaultPage`, `onPageChange`) and renders each page as a button.
