# Recipes

Five recipes built from Polymorph parts. The first four screens come from code in this repo. Imports come from
`@omega24/polymorph`. The sources use small helpers of the demo app, so the code here is trimmed. The last recipe has
no source app in this repo: the Freshness stories show its UI part.

## Settings form

Use it for a page of labelled fields that work on a phone and on a wide screen.

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@omega24/polymorph";
import { Field, FieldDescription, FieldGroup, FieldLabel, Input, Textarea } from "@omega24/polymorph";
import { NativeSelect, NativeSelectOption } from "@omega24/polymorph";

export function ProfileCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Labels sit above fields on phones and beside them on wider cards.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="responsive">
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input id="name" defaultValue="Ana Okafor" autoComplete="name" />
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="timezone">Time zone</FieldLabel>
            <NativeSelect id="timezone" defaultValue="Europe/Berlin">
              <NativeSelectOption value="Europe/Berlin">Berlin (UTC+1)</NativeSelectOption>
              <NativeSelectOption value="Asia/Tokyo">Tokyo (UTC+9)</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="bio">Bio</FieldLabel>
            <Textarea id="bio" defaultValue="Product lead." />
            <FieldDescription>Shown on your profile and in mentions.</FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
```

- `Field orientation="responsive"` puts the label above the control in a narrow `FieldGroup` and beside it from 28rem.
  Use `orientation="horizontal"` for switches and checkboxes.
- `FieldLabel htmlFor` must match the control `id`.
- `FieldGroup` spaces the fields. `FieldError` shows an error under a field; set `data-invalid` on the `Field` and
  `aria-invalid` on the control.

Source: [profile-card.tsx](../apps/sandbox/src/screens/settings/profile-card.tsx) and the rest of
[the settings screen](../apps/sandbox/src/screens/settings). Story: Atlas settings in
[demo-app.stories.tsx](../apps/docs/stories/demo-app.stories.tsx).

## Dashboard stat tiles

Use it for a row of numbers with a trend and a progress bar. The tiles wrap by width, not by breakpoint.

```tsx
import { Badge, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@omega24/polymorph";
import { Grid, Progress } from "@omega24/polymorph";

const STATS = [
  { title: "Release 2.4", value: "72%", note: "18 of 25 tasks done", progress: 72, trend: "On track" },
  { title: "In review", value: "4", note: "Waiting on a reviewer", progress: 40, trend: "Steady" },
  { title: "Blocked", value: "2", note: "Needs a decision today", progress: 10, trend: "Action" },
] as const;

export function StatCards() {
  return (
    <Grid min="xs" gap="md">
      {STATS.map((stat) => (
        <Card key={stat.title}>
          <CardHeader>
            <CardDescription>{stat.title}</CardDescription>
            <CardTitle className="text-3xl tabular-nums">{stat.value}</CardTitle>
            <CardAction>
              <Badge variant={stat.trend === "Action" ? "destructive" : "secondary"}>{stat.trend}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Progress value={stat.progress} aria-label={`${stat.title} progress`} />
            <p className="text-sm text-muted-foreground">{stat.note}</p>
          </CardContent>
        </Card>
      ))}
    </Grid>
  );
}
```

- `Grid min="xs"` fits as many columns as the minimum tile width allows.
- `CardAction` puts the badge in the corner of the header.
- `Progress` needs an `aria-label`.

Source: [stats.tsx](../apps/sandbox/src/screens/dashboard/stats.tsx). The source computes the numbers from the
demo task list. Story: Atlas dashboard in [demo-app.stories.tsx](../apps/docs/stories/demo-app.stories.tsx).

## Map with dark base tiles

Use it to put a Leaflet map (`MapFrame`) on a dashboard. One rule fits every palette: the base tiles go grey and
slightly see-through, so the `background` colour of the map shows through and the palette tints them. No setup for
each tile provider.

```tsx
"use client";

import { MapFrame, MapFrameOverlay } from "@omega24/polymorph/map-frame";
import type { Layer } from "leaflet";

import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";

export function RadarMap() {
  // Leaflet reads `window` when it loads, and a layer lives on one map only: so each map makes its own layers in an effect.
  const [layers, setLayers] = useState<Layer[]>([]);
  useEffect(() => {
    let cancelled = false;
    void import("leaflet").then(({ TileLayer }) => {
      if (cancelled) {
        return;
      }
      const base = new TileLayer("https://tile.example.com/{z}/{x}/{y}.png", {
        attribution: "© the tile provider",
        className: "grayscale dark:brightness-90 dark:contrast-75 dark:invert",
        opacity: 0.8,
      });
      const radar = new TileLayer("https://radar.example.com/{z}/{x}/{y}.png", { opacity: 0.7 });
      setLayers([base, radar]);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MapFrame
      label="Rain radar"
      center={[52.52, 13.4]}
      zoom={7}
      layers={layers}
      unlockLabel="Unlock to pan"
      lockLabel="Lock map"
    >
      <MapFrameOverlay corner="top-end">Data as of 21:40</MapFrameOverlay>
    </MapFrame>
  );
}
```

- Leaflet is the app's own dependency (`leaflet ^1.9.4`, optional peer). TypeScript apps also need `@types/leaflet`.
  Import `leaflet/dist/leaflet.css` once.
- The filter makes the tiles grey; in dark mode it also lowers contrast and inverts them. `opacity: 0.8` lets the
  `background` of the map show through, which tints the grey tiles with the palette. Radar and other data layers do
  not get the `className`, so they keep their colours.
- A blend mode on the tile pane does not work: Leaflet's panes are separate stacking groups, so the blend sees no
  backdrop. Opacity does not depend on that.
- The map is as light or dark as the palette's `background`, so a near-black palette gives a near-black map. Radar
  colours need enough contrast against that grey map.
- `MapFrame` themes the attribution, popups and the map background with tokens; the lock button and overlays are
  Polymorph parts.

## Confirm a destructive action

Use it before an action that cannot be undone. The dialog is a bottom sheet on phones and a modal on desktop.

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@omega24/polymorph";

export function DeleteProject() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            The project, its files and its history are removed for everyone. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep project</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

- Name the safe choice in `AlertDialogCancel` ("Keep project"), not just "Cancel".
- Put your action in `onClick` on `AlertDialogAction`. A client component needs `"use client"` for this; see
  [server-and-client.md](./server-and-client.md).
- `presentation` on `AlertDialogContent` forces `"sheet"` or `"modal"`. The default is `"auto"`.

Source: [alert-dialog.stories.tsx](../apps/docs/stories/alert-dialog.stories.tsx), which is also the story.

## App layout with a sidebar

Use it for the frame of an app: a header, navigation and a main area.

```tsx
import {
  AppShell,
  AppShellAside,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavItem,
  Button,
  Icon,
} from "@omega24/polymorph";

const NAV = [
  { label: "Home", icon: "panel-left" },
  { label: "Search", icon: "search" },
  { label: "Calendar", icon: "calendar" },
] as const;

export function Shell() {
  return (
    <AppShell>
      <AppShellHeader>
        <h1 className="flex-1 text-lg">Projects</h1>
        <Button size="sm">New project</Button>
      </AppShellHeader>
      <AppShellNav>
        {NAV.map((item, i) => (
          <AppShellNavItem key={item.label} href={`#${item.label}`} icon={<Icon name={item.icon} />} active={i === 0}>
            {item.label}
          </AppShellNavItem>
        ))}
      </AppShellNav>
      <AppShellMain className="p-4">Content</AppShellMain>
      <AppShellAside className="p-4">Details</AppShellAside>
    </AppShell>
  );
}
```

- `AppShellNav` is a bottom tab bar on phones, an icon rail on tablets and a sidebar from 1200px wide.
- `AppShellNavItem` takes `icon` and `active` (the current page).
- `AppShellAside` is optional. It shows beside the content only at the `wide` size class (2400px and up), so
  make its content reachable another way on smaller screens.

Source and story: [app-shell.stories.tsx](../apps/docs/stories/app-shell.stories.tsx).

## Live data over server-sent events

Use it for a widget that shows a value that a server pushes, and says how fresh the value is.

```tsx
// live.ts: one EventSource for the page.
import { useEffect, useState, useSyncExternalStore } from "react";

type Listener = (delta: unknown) => void;
type Connection = "open" | "reconnecting";

const listeners = new Map<string, Set<Listener>>();
const watchers = new Set<() => void>();
let connection: Connection = "open"; // the first frame is fresh server data
let source: EventSource | undefined;

function setConnection(next: Connection) {
  connection = next;
  watchers.forEach((notify) => notify());
}

function connect() {
  source = new EventSource("/events");
  source.onopen = () => setConnection("open");
  source.onerror = () => setConnection("reconnecting"); // EventSource reconnects by itself
  source.onmessage = (event) => {
    const { channel, delta } = JSON.parse(event.data);
    listeners.get(channel)?.forEach((fn) => fn(delta));
  };
}

export function subscribe(channel: string, fn: Listener) {
  if (!source) {
    connect();
  }
  const set = listeners.get(channel) ?? new Set();
  listeners.set(channel, set.add(fn));
  return () => void set.delete(fn);
}

function watch(notify: () => void) {
  watchers.add(notify);
  return () => void watchers.delete(notify);
}

export function useConnection(): Connection {
  return useSyncExternalStore(
    watch,
    () => connection,
    () => "open",
  );
}

// The first frame comes from the page's server data, so nothing flashes.
type Frame<T> = { value: T; updatedAt: string };

export function useChannel<T>(channel: string, initial: Frame<T> | undefined, apply: (value: T, delta: any) => T) {
  const [frame, setFrame] = useState(initial);
  useEffect(
    () =>
      subscribe(channel, (delta) =>
        setFrame((f) => f && { value: apply(f.value, delta), updatedAt: new Date().toISOString() }),
      ),
    [channel, apply],
  );
  return frame;
}

// Widget.tsx
import { Skeleton, Stat } from "@omega24/polymorph";
import { Freshness } from "@omega24/polymorph/dates";

const add = (total: number, delta: number) => total + delta;

export function OnlineNow({ first }: { first?: { value: number; updatedAt: string } }) {
  const frame = useChannel("online", first, add);
  const connection = useConnection();
  if (!frame) {
    return <Skeleton className="h-16 w-40" />;
  }
  const stat = <Stat value={frame.value} label="Online now" />;
  return (
    <section>
      <Freshness updatedAt={frame.updatedAt} connection={connection} staleAfter={60} />
      {connection === "reconnecting" ? <Skeleton variant="stale">{stat}</Skeleton> : stat}
    </section>
  );
}
```

- Send deltas, not full snapshots.
- Send an `id:` with each event. The browser then resumes with `Last-Event-ID` after a reconnect.
- Use one stream for each page, not for each widget. HTTP/1.1 allows 6 connections for each host.
- Render the first frame on the server and pass it as `initial`.
- `Skeleton` (loading) shows only when there is no first frame. `Skeleton variant="stale"` dims the last value while the stream reconnects.

Story for the UI part: [freshness.stories.tsx](../apps/docs/stories/freshness.stories.tsx).
