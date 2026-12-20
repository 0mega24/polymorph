import type { Layer, Map as LeafletMap, Marker } from "leaflet";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import { loadLeaflet } from "./load-leaflet.ts";
import type { LeafletClasses } from "./load-leaflet.ts";
import { MAP_FRAME_HERE } from "./map-frame.styles.ts";

export type LatLng = readonly [lat: number, lng: number];
export type MapKit = { classes: LeafletClasses; map: LeafletMap };

export function useLeafletMap(element: RefObject<HTMLElement | null>): MapKit | null {
  const [kit, setKit] = useState<MapKit | null>(null);
  useEffect(() => {
    let cancelled = false;
    let created: LeafletMap | null = null;
    // Leaflet measures only on a window resize; a sidebar or grid change needs this.
    let observer: ResizeObserver | null = null;
    const load = async (): Promise<void> => {
      const classes = await loadLeaflet();
      if (cancelled || !element.current) {
        return;
      }
      created = new classes.Map(element.current, {
        zoomControl: false,
        keyboard: false,
        dragging: false,
        scrollWheelZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        touchZoom: true,
      });
      const map = created;
      observer = new ResizeObserver(() => {
        map.invalidateSize();
      });
      observer.observe(element.current);
      setKit({ classes, map });
    };
    // oxlint-disable-next-line no-void -- a failed import (peer missing) is an unhandled rejection on purpose
    void load();
    return () => {
      cancelled = true;
      observer?.disconnect();
      created?.remove();
      // The other effects must not keep a removed map (Fast Refresh, Activity hidden then visible).
      setKit(null);
    };
  }, [element]);
  return kit;
}

/** Locked: only a two-finger pinch moves the map, so the wheel and one finger scroll the page. */
export function useMapLock(kit: MapKit | null, unlocked: boolean): void {
  useEffect(() => {
    if (!kit) {
      return;
    }
    const { map } = kit;
    for (const handler of [map.dragging, map.scrollWheelZoom, map.doubleClickZoom, map.boxZoom, map.keyboard]) {
      if (unlocked) {
        handler.enable();
      } else {
        handler.disable();
      }
    }
  }, [kit, unlocked]);
}

export function useMapView(kit: MapKit | null, center: LatLng, zoom: number): void {
  // The numbers are the deps, not the tuple: a new array with the same values must not move the map.
  const [lat, lng] = center;
  useEffect(() => {
    kit?.map.setView([lat, lng], zoom);
  }, [kit, lat, lng, zoom]);
}

/** Removes the layers that left `layers` since the last run, and adds each layer the map does not hold yet. */
export function useMapLayers(kit: MapKit | null, layers: readonly Layer[]): void {
  // The previous array, to remove what left; `hasLayer` re-adds layers to a map that was made again.
  const previous = useRef<readonly Layer[]>([]);
  useEffect(() => {
    if (!kit) {
      return;
    }
    for (const layer of previous.current) {
      if (!layers.includes(layer)) {
        layer.remove();
      }
    }
    for (const layer of layers) {
      if (!kit.map.hasLayer(layer)) {
        kit.map.addLayer(layer);
      }
    }
    previous.current = layers;
  }, [kit, layers]);
}

function hereIcon(label: string): HTMLElement {
  const root = document.createElement("div");
  const dot = document.createElement("span");
  const text = document.createElement("span");
  root.className = MAP_FRAME_HERE.root;
  dot.className = MAP_FRAME_HERE.dot;
  text.className = MAP_FRAME_HERE.label;
  // textContent, never an HTML string: the label is app data.
  text.textContent = label;
  root.append(dot, text);
  return root;
}

export function useHereMarker(kit: MapKit | null, here: { position: LatLng; label: string } | undefined): void {
  const lat = here?.position[0];
  const lng = here?.position[1];
  const label = here?.label;
  useEffect(() => {
    let marker: Marker | null = null;
    if (kit && lat !== undefined && lng !== undefined && label !== undefined) {
      const icon = new kit.classes.DivIcon({ html: hereIcon(label), className: "", iconSize: [0, 0] });
      // keyboard and interactive off: else Leaflet gives the marker an unnamed role="button".
      marker = new kit.classes.Marker([lat, lng], { icon, keyboard: false, interactive: false });
      marker.addTo(kit.map);
    }
    return () => {
      marker?.remove();
    };
  }, [kit, lat, lng, label]);
}
