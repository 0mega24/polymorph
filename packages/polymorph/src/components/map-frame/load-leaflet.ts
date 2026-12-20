import type { DivIcon, Map as LeafletMap, Marker } from "leaflet";

/** The Leaflet classes MapFrame uses. */
export type LeafletClasses = { Map: typeof LeafletMap; Marker: typeof Marker; DivIcon: typeof DivIcon };

// Leaflet 1.9 reads `window` when it loads, so it is imported in an effect and never on the server.
// A failed import (the optional peer is missing) is an unhandled rejection on purpose.
export async function loadLeaflet(): Promise<LeafletClasses> {
  const leaflet = await import("leaflet");
  return { Map: leaflet.Map, Marker: leaflet.Marker, DivIcon: leaflet.DivIcon };
}
