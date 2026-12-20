// Leaflet's own CSS sets plain colours and fonts; these arbitrary variants replace them with tokens. They are
// `!important` because an app's leaflet.css is not in a CSS layer, so it would beat Tailwind's layered utilities.
const LEAFLET_THEME = [
  "[&_.leaflet-container]:bg-background! [&_.leaflet-container]:font-sans!",
  "[&_.leaflet-container_.leaflet-control-attribution]:bg-background/80!",
  "[&_.leaflet-container_.leaflet-control-attribution]:text-muted-foreground!",
  "[&_.leaflet-container_.leaflet-control-attribution_a]:text-foreground!",
  // Attribution links are tiny; the hit area keeps them reachable on touch (44 px).
  "[&_.leaflet-container_.leaflet-control-attribution_a]:hit-area",
  "[&_.leaflet-container_.leaflet-popup-content-wrapper]:bg-popover!",
  "[&_.leaflet-container_.leaflet-popup-content-wrapper]:text-popover-foreground!",
  "[&_.leaflet-container_.leaflet-popup-tip]:bg-popover!",
];

// The root: a rounded, clipped frame with the Leaflet theme.
export const MAP_FRAME_ROOT = ["relative aspect-video overflow-hidden rounded-lg", ...LEAFLET_THEME];

// `isolate` keeps Leaflet's z-indexes (up to 1000) inside the map, so the overlays only need z-10.
export const MAP_FRAME_MAP =
  "absolute inset-0 isolate outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset";

// The bottom corners sit above Leaflet's attribution strip, which stays visible.
export const MAP_FRAME_CORNER = {
  "top-start": "top-2 start-2",
  "top-end": "top-2 end-2",
  "bottom-start": "bottom-6 start-2",
  "bottom-end": "bottom-6 end-2",
} as const;

// A quiet surface so text passes contrast. Half the width at most, so two overlays on one edge (and the lock
// button) do not overlap on a phone.
export const MAP_FRAME_OVERLAY =
  "absolute z-10 max-w-[calc(50%-0.75rem)] rounded-md bg-background/90 p-2 text-sm text-foreground";

// The "you are here" marker: a dot and a visible text label.
export const MAP_FRAME_HERE = {
  root: "relative",
  dot: "absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-background",
  label:
    "absolute start-2.5 w-max max-w-48 -translate-y-1/2 rounded bg-background/90 px-1.5 py-0.5 text-xs text-foreground",
} as const;
