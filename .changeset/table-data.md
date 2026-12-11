---
"@omega24/polymorph": minor
---

Table parts for data. `TableSortHead` is a column header with one link for each sort direction and `aria-sort` on
the sorted column, so the server sorts and the page keeps no state. `TableSelectCell` holds a row checkbox (`head`
for "select all"). `Table stickyHeader` keeps the header row in view while the rows scroll. The app keeps the data.
