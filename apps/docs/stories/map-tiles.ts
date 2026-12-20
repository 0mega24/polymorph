import { GridLayer } from "leaflet";
import type { Coords, GridLayerOptions, Layer } from "leaflet";

// No network: the tiles are token-coloured divs, so e2e and the baselines do not depend on a provider.
const TILE = "border border-border/50";
const RASTER = ["#f2efe9", "#e8e4da", "#aad3df"];
const BLOBS = ["bg-chart-1/70", "bg-chart-2/70", "bg-chart-3/70", "bg-chart-4/80"];

export type Kind = "base" | "radar" | "raster";

class DemoTiles extends GridLayer {
  private readonly kind: Kind;

  public constructor(kind: Kind, options: GridLayerOptions) {
    super({ attribution: kind === "radar" ? "Radar: demo" : "Map tiles: demo", ...options });
    this.kind = kind;
  }

  public override createTile({ x, y }: Coords): HTMLElement {
    const tile = document.createElement("div");
    const seed = Math.abs(x * 31 + y * 17);
    if (this.kind === "raster") {
      // A provider tile: fixed light colours, as a real raster map has. The recipe turns it grey and dark.
      tile.style.background = RASTER[seed % RASTER.length] ?? "";
      tile.style.border = "1px solid #d5d0c4";
    } else if (this.kind === "base") {
      tile.className = `${TILE} ${seed % 3 === 0 ? "bg-muted" : "bg-muted/40"}`;
    } else if (seed % 2 === 0) {
      const blob = document.createElement("div");
      blob.className = `absolute size-24 rounded-full blur-xl ${BLOBS[seed % BLOBS.length] ?? ""}`;
      blob.style.insetInlineStart = `${(seed * 13) % 160}px`;
      blob.style.insetBlockStart = `${(seed * 7) % 160}px`;
      tile.append(blob);
    }
    tile.classList.add("relative");
    return tile;
  }
}

export function tiles(kind: Kind, options: GridLayerOptions = {}): Layer {
  // Radar sits in its own pane, above the base tiles.
  return new DemoTiles(kind, kind === "radar" ? { pane: "overlayPane", ...options } : options);
}
