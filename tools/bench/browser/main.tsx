// The bench page. Playwright calls `bench`; every number is timed here, in the browser, with the one sampler.
import { createElement } from "react";
import type { ReactElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { renderToString } from "react-dom/server";

import { BlocksPage } from "../blocks.tsx";
import { cases, needsJs } from "../cases.tsx";
import type { Case } from "../cases.tsx";
import { Mark } from "./mark.tsx";
import { sample } from "./sample.ts";
import type { Stats } from "./sample.ts";
import { staticTree } from "./static.ts";

export type Variant = "polymorph" | "floor" | "html" | "static";
type Timings = { readonly scriptMs: Stats; readonly layoutMs: Stats };
type Updated = Timings & { readonly commits: number };

export type Bench = {
  list: () => { name: string; interactive: boolean; html: boolean }[];
  mount: (name: string, variant: Variant, count: number) => Promise<Timings>;
  update: (name: string, variant: Variant) => Promise<Updated>;
  hydrate: () => Promise<Stats>;
  /** Mounts `count` instances and keeps them alive, for the memory numbers. */
  keep: (name: string, variant: Variant, count: number) => void;
  clear: () => void;
  /** Many mounts of 100 polymorph instances, for the CPU profile. */
  profileMounts: (name: string) => void;
};

declare global {
  // `bench` is the page's API. `commitCounter` is set by index.html before React loads.
  var bench: Bench;
  var commitCounter: { commits: number };
}

const quick = new URLSearchParams(location.search).has("quick");
const WARMUP = quick ? 5 : 10;
// The gate takes the fastest sample. With 5 samples one busy moment of a shared CI runner spoiled all of them.
const SAMPLES = quick ? 20 : 30;
const EMPTY: Stats = { samples: 0, medianMs: 0, p25Ms: 0, p75Ms: 0, minMs: 0 };
const PROFILE_MOUNTS = quick ? 20 : 200;
const PROFILE_INSTANCES = 100;
const counter = globalThis.commitCounter;

function find(name: string): Case {
  const found = cases.find((item) => item.name === name);
  if (found === undefined) {
    throw new Error(`unknown case ${name}`);
  }
  return found;
}

const trees = new Map<string, ReactElement>();

function component(name: string, variant: Variant): () => ReactElement {
  const found = find(name);
  if (variant === "static") {
    const tree = trees.get(name) ?? staticTree(found.Polymorph);
    trees.set(name, tree);
    return () => tree;
  }
  return variant === "polymorph" ? found.Polymorph : found.Floor;
}

function many(Part: () => ReactElement, count: number): ReactElement {
  return (
    <>
      {Array.from({ length: count }, (_, key) => (
        <Part key={key} />
      ))}
    </>
  );
}

function container(): HTMLElement {
  const host = document.createElement("div");
  document.body.append(host);
  return host;
}

/** Renders and commits at once; returns the unmount function. */
function show(host: HTMLElement, element: ReactElement): () => void {
  const root = createRoot(host);
  flushSync(() => {
    root.render(element);
  });
  return () => {
    flushSync(() => {
      root.unmount();
    });
    host.remove();
  };
}

/** Forces style and layout of the whole page, top layer included, and returns the time since `start`. */
function layoutSince(start: number): number {
  document.body.getBoundingClientRect();
  return performance.now() - start;
}

/** Script time (render and commit), then script + style + layout. */
function timeMount(name: string, variant: Variant, count: number): number[] {
  const host = container();
  const element = variant === "html" ? null : many(component(name, variant), count);
  const markup = variant === "html" ? renderToString(createElement(find(name).Floor)).repeat(count) : "";
  const start = performance.now();
  const unmount = element === null ? undefined : show(host, element);
  if (element === null) {
    host.innerHTML = markup;
  }
  const script = performance.now() - start;
  const layout = layoutSince(start);
  if (unmount === undefined) {
    host.remove();
  } else {
    unmount();
  }
  return [script, layout];
}

// An open popover is browser state, not markup, so it is counted too.
function snapshot(): string {
  const values = [...document.querySelectorAll("input")].map((input) => `${input.value}${input.checked}`);
  return `${document.body.innerHTML}${values.join(",")}${document.querySelectorAll(":popover-open").length}`;
}

// React flushes the update of a discrete event in a microtask. A real click ends its call stack first, so the timing
// ends after one microtask turn, not after a frame (no paint or rAF wait). The check proves that the page changed.
async function timeUpdate(name: string, variant: Variant): Promise<{ times: number[]; commits: number }> {
  const { interact } = find(name);
  const host = container();
  const unmount = show(host, createElement(component(name, variant)));
  counter.commits = 0;
  const before = snapshot();
  const start = performance.now();
  await interact?.(host);
  await Promise.resolve();
  const script = performance.now() - start;
  const layout = layoutSince(start);
  const { commits } = counter;
  if (snapshot() === before) {
    throw new Error(`${name} ${variant}: the action changed nothing`);
  }
  unmount();
  return { times: [script, layout], commits };
}

async function mount(name: string, variant: Variant, count: number): Promise<Timings> {
  if (variant === "html" && needsJs.has(name)) {
    throw new Error(`${name} has no html variant`);
  }
  const [scriptMs = EMPTY, layoutMs = EMPTY] = await sample(() => timeMount(name, variant, count), WARMUP, SAMPLES);
  return { scriptMs, layoutMs };
}

async function update(name: string, variant: Variant): Promise<Updated> {
  let commits = 0;
  const [scriptMs = EMPTY, layoutMs = EMPTY] = await sample(
    async () => {
      const result = await timeUpdate(name, variant);
      ({ commits } = result);
      return result.times;
    },
    WARMUP,
    SAMPLES,
  );
  return { scriptMs, layoutMs, commits };
}

const markup = renderToString(<BlocksPage />);

// Hydration is async. The layout effect of Mark runs in the first commit and ends the timing; the clean-up waits until
// the commit is out (the await resumes in a microtask after the task that committed).
async function timeHydrate(): Promise<number[]> {
  const host = container();
  host.innerHTML = markup;
  const start = performance.now();
  const roots: Root[] = [];
  // eslint-disable-next-line promise/avoid-new -- the commit is a callback, not a promise
  const ms = await new Promise<number>((resolve) => {
    const onCommit = (): void => {
      resolve(performance.now() - start);
    };
    roots.push(hydrateRoot(host, <Mark onCommit={onCommit} />));
  });
  roots[0]?.unmount();
  host.remove();
  return [ms];
}

function describe({ name, interact }: Case): { name: string; interactive: boolean; html: boolean } {
  return { name, interactive: interact !== undefined, html: !needsJs.has(name) };
}

const kept: (() => void)[] = [];

globalThis.bench = {
  list: () => cases.map((item) => describe(item)),
  mount,
  update,
  hydrate: async () => {
    const [stats = EMPTY] = await sample(timeHydrate, WARMUP, SAMPLES);
    return stats;
  },
  keep: (name, variant, count) => {
    const instances = many(component(name, variant), count);
    kept.push(show(container(), instances));
  },
  clear: () => {
    for (const unmount of kept.splice(0)) {
      unmount();
    }
  },
  profileMounts: (name) => {
    for (let i = 0; i < PROFILE_MOUNTS; i += 1) {
      timeMount(name, "polymorph", PROFILE_INSTANCES);
    }
  },
};
