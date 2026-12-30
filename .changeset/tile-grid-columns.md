---
"@omega24/polymorph": patch
---

TileGrid `columns` works in any parent. Before, it gave one column unless a parent was a CSS container. A tile is never narrower than `min`.

DatedList: the detail of a row gets its own column on the right when there is room, as documented. Before, it always stayed under the title.
