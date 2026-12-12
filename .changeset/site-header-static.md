---
"@omega24/polymorph": minor
---

SiteHeader is server-safe and ships no client JavaScript. The nav renders once: inline on wide headers, and on narrow
headers the menu button shows it as a native popover panel (`popover` attribute). The Radix sheet menu is now an
opt-in part: pass `menu={<SiteHeaderSheetMenu label="Menu">{links}</SiteHeaderSheetMenu>}`. The menu button is a
plain button that opens the nav popover; the sheet's dialog and title appear only with `SiteHeaderSheetMenu`.
