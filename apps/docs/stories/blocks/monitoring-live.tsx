import { TimeSeries } from "@omega24/polymorph/charts";
import { Freshness } from "@omega24/polymorph/dates";
import { MapFrame, MapFrameOverlay } from "@omega24/polymorph/map-frame";
import { useMemo } from "react";
import type { ReactElement } from "react";

import { tiles } from "../map-tiles.ts";
import { NOW } from "./format.ts";

// Fixed data: no timers or random numbers, so screenshots are stable.
const POINTS = 60;
const HOUR = 3_600_000;
const END = Date.parse(NOW);
const times = Array.from({ length: POINTS }, (_, index) => END - HOUR + (index * HOUR) / (POINTS - 1));
const wave = (index: number, period: number): number => Math.sin((index * 2 * Math.PI) / period);
const cpu = times.map((_, index) => 0.45 + 0.25 * wave(index, 20) + (index / POINTS) * 0.25);
const memory = times.map((_, index) => 0.6 + 0.05 * wave(index, 30) + (index / POINTS) * 0.08);

const BERLIN = [52.52, 13.4] as const;

export function HostHistory(): ReactElement {
  return (
    <TimeSeries
      label="Host pve-01 over the last hour"
      times={times}
      series={[
        { label: "CPU", values: cpu },
        { label: "Memory", values: memory },
      ]}
      domain={[0, 1]}
      format={{ style: "percent" }}
      locale="en"
      timeZone="UTC"
      threshold={0.9}
    />
  );
}

export function Radar(): ReactElement {
  const layers = useMemo(() => [tiles("base"), tiles("radar")], []);
  return (
    <MapFrame
      label="Rain radar"
      center={BERLIN}
      zoom={7}
      layers={layers}
      unlockLabel="Unlock to pan"
      lockLabel="Lock map"
      here={{ position: BERLIN, label: "You are here" }}
    >
      <MapFrameOverlay corner="top-end">Data as of 30 s ago</MapFrameOverlay>
    </MapFrame>
  );
}

export function Updated(): ReactElement {
  return <Freshness updatedAt="2026-12-12T08:59:30Z" now={NOW} locale="en" className="text-xs" />;
}
