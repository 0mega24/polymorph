// Size metric: JS and CSS bytes (minified, gzip, brotli) for each case, polymorph and floor, bundled and compiled
// the same way as tools/bundle (see measure.ts). Writes results/size.json.
import path from "node:path";

import { REACT } from "../bundle/build.ts";
import { writeResult } from "./common.ts";
import {
  appCss,
  candidates,
  caseNames,
  code,
  diff,
  floorCss,
  here,
  minifyCss,
  polymorphJs,
  sizes,
  themeCss,
} from "./measure.ts";

const baseCss = sizes(await themeCss([]));
const floorParts = floorCss();

async function caseRow(name: string): Promise<unknown> {
  const { ownCode, ...poly } = await polymorphJs(name);
  const floor = sizes(await code(path.join(here, "floor", `${name}.ts`), REACT));
  const withCss = sizes(await themeCss(candidates(ownCode)));
  return {
    polymorph: { ...poly, css: diff(withCss, baseCss) },
    floor: { js: floor, css: sizes(minifyCss(floorParts.get(name) ?? "")) },
  };
}

const rows: Record<string, unknown> = {};
for (const name of caseNames()) {
  rows[name] = await caseRow(name);
}

const helpers = await polymorphJs("helpers");
const provider = await polymorphJs("provider");
const app = sizes(await appCss());
// The parts the three sites in ~/projects/sites import (2026-12), the parts those use, and the icons.
const SITE_PARTS = [
  "alert",
  "button",
  "card",
  "cluster",
  "container",
  "dated-list",
  "heading",
  "heatmap-calendar",
  "kbd",
  "pane",
  "prose",
  "section",
  "site-footer",
  "site-header",
  "stack",
  "status-bar",
  "tile-grid",
  "sheet",
  "dialog",
  "overlay",
  "grid",
];
const siteApp = sizes(await appCss(["icons", ...SITE_PARTS.map((part) => `components/${part}`)]));
const reactCode = await code(path.join(here, "react-entry.ts"), []);
const floorShared = sizes(minifyCss(floorParts.get("shared") ?? ""));
writeResult("size", {
  cases: rows,
  shared: {
    react: sizes(reactCode),
    tailwindMerge: helpers.tailwindMerge,
    helpers: helpers.own,
    provider: provider.own,
    providerRadix: provider.radix,
    css: baseCss,
    "app CSS (theme.css @source ../dist)": app,
    "app CSS, the sites' parts (theme-core.css + @source per part)": siteApp,
    floorCss: floorShared,
  },
});
