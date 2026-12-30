import {
  Cluster,
  Meter,
  Stat,
  Status,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@omega24/polymorph";
import { Sparkline } from "@omega24/polymorph/charts";
import { Eyebrow } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { HostHistory, Radar, Updated } from "./monitoring-live.tsx";
import { BlockCard } from "./shared.tsx";

// Fixed data: no timers or random numbers, so screenshots are stable.
const STATS = [
  {
    label: "CPU",
    value: "34%",
    points: [30, 32, 28, 35, 41, 38, 33, 29, null, 36, 42, 39, 34, 30, 28, 32, 37, 35, 33, 34],
    domain: [0, 100],
  },
  {
    label: "Memory",
    value: "61%",
    points: [55, 55, 56, 57, 58, 58, 59, 59, 60, 60, 60, 61, 61, 61, 62, 61, 61, 61, 61, 61],
    domain: [0, 100],
  },
  {
    label: "Temperature",
    value: "58°C",
    points: [48, 49, 49, 50, 51, 52, 53, 52, 51, 50, 51, 52, 53, 54, 56, 58, 57, 56, 57, 58],
    domain: [30, 70],
    threshold: 55,
  },
] as const satisfies readonly {
  label: string;
  value: string;
  points: readonly (number | null)[];
  domain: readonly [number, number];
  threshold?: number;
}[];

const SERVICES = [
  { name: "nginx", state: "ok", word: "Running", ping: "4 ms" },
  { name: "postgres", state: "ok", word: "Running", ping: "7 ms" },
  { name: "mail", state: "down", word: "Down", ping: "timeout" },
  { name: "backup", state: "off", word: "Stopped", ping: "-" },
] as const;

function Header(): ReactElement {
  return (
    <Cluster justify="between">
      <Eyebrow>Host pve-01</Eyebrow>
      <ToggleGroup type="single" defaultValue="1h" aria-label="Range">
        {["5m", "1h", "24h"].map((range) => (
          <ToggleGroupItem key={range} value={range}>
            {range}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Cluster>
  );
}

function Stats(): ReactElement {
  return (
    <div className="grid grid-cols-3 gap-4">
      {STATS.map(({ label, value, ...line }) => (
        <Stat key={label} size="sm" label={label} value={value}>
          <Sparkline {...line} label={`${label}, last 20 samples`} />
        </Stat>
      ))}
    </div>
  );
}

function Disk(): ReactElement {
  return (
    <div className="grid gap-2">
      <div className="flex justify-between gap-2 text-sm">
        <span id="monitoring-disk">Disk</span>
        <span className="text-muted-foreground tabular-nums">full in ~5 weeks</span>
      </div>
      <Meter
        max={100}
        low={75}
        high={90}
        optimum={0}
        value={64}
        aria-labelledby="monitoring-disk"
        aria-valuetext="64%, full in ~5 weeks"
      />
    </div>
  );
}

function Services(): ReactElement {
  return (
    <Table scrollLabel="Services" size="sm">
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-end">Ping</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {SERVICES.map(({ name, state, word, ping }) => (
          <TableRow key={name} className={state === "off" ? "text-muted-foreground" : undefined}>
            <TableCell>{name}</TableCell>
            <TableCell>
              <Status state={state}>{word}</Status>
            </TableCell>
            <TableCell className="text-end tabular-nums">{ping}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function MonitoringBlock(): ReactElement {
  return (
    <BlockCard title="Homelab" description="Hosts and services, live.">
      <Header />
      <Stats />
      <HostHistory />
      <Disk />
      <Services />
      <Radar />
      <Updated />
    </BlockCard>
  );
}
