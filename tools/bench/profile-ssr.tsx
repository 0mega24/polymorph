// The SSR loop that profile.ts runs under the V8 profiler. Built unminified, with React and polymorph left as imports,
// so every frame keeps the file of its package.
import { renderToString } from "react-dom/server";

import { BlocksPage } from "./blocks.tsx";
import { cases } from "./cases.tsx";

/** Renders the case (or "blocks") over and over for `ms` milliseconds. */
export function renderLoop(name: string, ms: number): void {
  const Part = name === "blocks" ? BlocksPage : cases.find((item) => item.name === name)?.Polymorph;
  if (Part === undefined) {
    throw new Error(`unknown case ${name}`);
  }
  const end = performance.now() + ms;
  while (performance.now() < end) {
    renderToString(<Part />);
  }
}
