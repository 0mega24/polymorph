---
"@omega24/polymorph": minor
---

New `MapFrame` and `MapFrameOverlay` in `@omega24/polymorph/map-frame`: a themed Leaflet map that does not trap
scrolling. It starts locked (the wheel and one finger scroll the page) and a button unlocks panning. Leaflet is an
optional peer (`leaflet ^1.9.4`; TypeScript apps also need `@types/leaflet`); the app makes the layers and passes them in. Every text comes from a prop.
