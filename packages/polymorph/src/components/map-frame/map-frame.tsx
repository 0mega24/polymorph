"use client";

import type { Layer } from "leaflet";
import { useRef, useState } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import { MAP_FRAME_CORNER, MAP_FRAME_MAP, MAP_FRAME_OVERLAY, MAP_FRAME_ROOT } from "./map-frame.styles.ts";
import { useHereMarker, useLeafletMap, useMapLayers, useMapLock, useMapView } from "./use-leaflet-map.ts";
import type { LatLng } from "./use-leaflet-map.ts";

export type { LatLng } from "./use-leaflet-map.ts";

export type MapFrameProps = Omit<ComponentProps<"div">, "children"> & {
  /** Accessible name of the map region. */
  label: string;

  /** Map centre as `[lat, lng]`. */
  center: LatLng;

  /** Leaflet zoom level. */
  zoom: number;

  /**
   * Leaflet layers the app makes (base tiles, radar). Synced by identity: keep the same object per layer. A layer
   * belongs to one map, so do not share a layer object between two `MapFrame`s.
   */
  layers: readonly Layer[];

  /** Lock button text while the map is locked, e.g. "Unlock to pan". */
  unlockLabel: string;

  /** Lock button text while the map is unlocked, e.g. "Lock map". */
  lockLabel: string;

  /** A "you are here" marker with a visible text label. */
  here?: { position: LatLng; label: string };

  /** `MapFrameOverlay` parts. */
  children?: ReactNode;
};

export type MapFrameOverlayProps = ComponentProps<"div"> & {
  /** The corner it sits in. There is no `bottom-end`: the lock button owns it. */
  corner: Exclude<keyof typeof MAP_FRAME_CORNER, "bottom-end">;
};

/**
 * A themed Leaflet map that does not trap scrolling: locked, the wheel and one finger scroll the page.
 * Leaflet is the app's optional peer; import from `@omega24/polymorph/map-frame`.
 */
export function MapFrame(ownProps: MapFrameProps): ReactElement {
  const { label, center, zoom, layers, unlockLabel, lockLabel, here, children, className, ...props } = useDefaults(
    "MapFrame",
    ownProps,
  );
  const element = useRef<HTMLDivElement>(null);
  const [unlocked, setUnlocked] = useState(false);
  const kit = useLeafletMap(element);
  useMapView(kit, center, zoom);
  useMapLayers(kit, layers);
  useMapLock(kit, unlocked);
  useHereMarker(kit, here);

  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the props are div props
    <div data-slot="map-frame" role="region" aria-label={label} className={cn(MAP_FRAME_ROOT, className)} {...props}>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={cn("absolute z-10", MAP_FRAME_CORNER["bottom-end"])}
        onClick={() => {
          setUnlocked(!unlocked);
        }}
      >
        {unlocked ? lockLabel : unlockLabel}
      </Button>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- focusable only while unlocked, for the arrow keys */}
      <div ref={element} data-slot="map-frame-map" tabIndex={unlocked ? 0 : -1} className={MAP_FRAME_MAP} />
      {children}
    </div>
  );
}

export function MapFrameOverlay({ corner, className, ...props }: MapFrameOverlayProps): ReactElement {
  return (
    <div
      data-slot="map-frame-overlay"
      className={cn(MAP_FRAME_OVERLAY, MAP_FRAME_CORNER[corner], className)}
      {...props}
    />
  );
}
