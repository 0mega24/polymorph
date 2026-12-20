import { PolymorphProvider, RelativeTime, ToggleGroup, ToggleGroupItem } from "@omega24/polymorph";
import { MapFrame, MapFrameOverlay } from "@omega24/polymorph/map-frame";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GridLayer } from "leaflet";
import type { Coords, GridLayerOptions, Layer } from "leaflet";
import { useMemo, useState } from "react";

// No network: the tiles are token-coloured divs, so e2e and the baselines do not depend on a provider.
const TILE = "border border-border/50";
const RASTER = ["#f2efe9", "#e8e4da", "#aad3df"];
const BLOBS = ["bg-chart-1/70", "bg-chart-2/70", "bg-chart-3/70", "bg-chart-4/80"];

type Kind = "base" | "radar" | "raster";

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

function tiles(kind: Kind, options: GridLayerOptions = {}): Layer {
  // Radar sits in its own pane, above the base tiles.
  return new DemoTiles(kind, kind === "radar" ? { pane: "overlayPane", ...options } : options);
}

const BERLIN = [52.52, 13.4] as const;
const BASE = {
  label: "Rain radar",
  center: BERLIN,
  zoom: 7,
  unlockLabel: "Unlock to pan",
  lockLabel: "Lock map",
} as const;

function Legend({ light, heavy }: { light: string; heavy: string }): React.ReactElement {
  return (
    <MapFrameOverlay corner="bottom-start" className="grid gap-1 text-xs">
      <span className="h-2 w-32 rounded-full bg-gradient-to-r from-chart-1/30 to-chart-4" />
      <span className="flex justify-between">
        <span>{light}</span>
        <span>{heavy}</span>
      </span>
    </MapFrameOverlay>
  );
}

function Radar({
  persist = false,
  base,
  kind = "base",
}: {
  persist?: boolean;
  base?: GridLayerOptions;
  kind?: Kind;
}): React.ReactElement {
  const [base_, radar] = useMemo(() => [tiles(kind, base), tiles("radar")], [base, kind]);
  const [shown, setShown] = useState<string[]>(() => {
    const saved = persist ? localStorage.getItem("map-frame-layers") : null;
    return saved === null ? ["radar"] : saved.split(",").filter(Boolean);
  });
  const layers = shown.includes("radar") ? [base_, radar] : [base_];
  const change = (value: string[]): void => {
    setShown(value);
    if (persist) {
      localStorage.setItem("map-frame-layers", value.join(","));
    }
  };
  return (
    <MapFrame {...BASE} layers={layers} here={{ position: BERLIN, label: "You are here" }}>
      <MapFrameOverlay corner="top-start">
        <ToggleGroup type="multiple" size="sm" value={shown} onValueChange={change} aria-label="Layers">
          <ToggleGroupItem value="radar">Radar</ToggleGroupItem>
        </ToggleGroup>
      </MapFrameOverlay>
      <MapFrameOverlay corner="top-end">
        Data as of <RelativeTime date="2026-12-12T21:40Z" now="2026-12-12T21:45Z" locale="en" />
      </MapFrameOverlay>
      <Legend light="light" heavy="heavy" />
    </MapFrame>
  );
}

const meta = { title: "Components/MapFrame", component: MapFrame, args: { ...BASE, layers: [] } } satisfies Meta<
  typeof MapFrame
>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Radar /> };

export const PersistedLayers: Story = { render: () => <Radar persist /> };

// The recipe in docs/recipes.md: a grey, slightly see-through base layer over the map background.
export const DarkTiles: Story = {
  render: () => (
    <Radar
      kind="raster"
      base={{ className: "grayscale dark:brightness-90 dark:contrast-75 dark:invert", opacity: 0.8 }}
    />
  ),
};

export const LongContent: Story = {
  render: () => {
    const layers = [tiles("base")];
    return (
      <MapFrame
        {...BASE}
        label="Rain radar for the whole metropolitan region around the capital"
        layers={layers}
        unlockLabel="Unlock the map to pan and zoom with one finger"
        lockLabel="Lock the map again"
        here={{ position: BERLIN, label: "You are here: a very long street name 123, 10115 Berlin" }}
      >
        <MapFrameOverlay corner="top-start">
          Precipitation over the next two hours, updated every five minutes
        </MapFrameOverlay>
        <MapFrameOverlay corner="top-end">Data as of 21:40 Central European Time</MapFrameOverlay>
        <Legend light="very light drizzle" heavy="very heavy rain" />
      </MapFrame>
    );
  },
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <MapFrame
          {...BASE}
          label="رادار المطر"
          layers={[tiles("base")]}
          unlockLabel="افتح للتحريك"
          lockLabel="اقفل الخريطة"
          here={{ position: BERLIN, label: "أنت هنا" }}
        >
          <MapFrameOverlay corner="top-start">البيانات حتى 21:40</MapFrameOverlay>
          <MapFrameOverlay corner="top-end">الطبقات</MapFrameOverlay>
        </MapFrame>
      </div>
    </PolymorphProvider>
  ),
};
