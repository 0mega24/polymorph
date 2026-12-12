// Builds the bench page with Vite, serves it from a tiny Node server and opens it in headless Chromium.
// The page is cross-origin isolated, so performance.now() has 5 us steps instead of 100 us.
import { once } from "node:events";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

import { chromium } from "@playwright/test";
import type { CDPSession, Page } from "@playwright/test";
import { build } from "vite";

import { QUICK } from "./common.ts";
import { pageCss } from "./measure.ts";

const here = import.meta.dirname;
const TYPES: Readonly<Record<string, string>> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

export type Host = {
  readonly page: Page;
  readonly cdp: CDPSession;
  readonly chromium: string;
  readonly close: () => Promise<void>;
};

// The profile build keeps names and module paths (no minify, one file for each module), so CPU time maps to packages.
async function buildPage(minify: boolean): Promise<string> {
  const outDir = path.join(here, minify ? "dist-bench" : "dist-profile");
  await build({
    configFile: false,
    logLevel: "silent",
    root: path.join(here, "browser"),
    build: {
      outDir,
      emptyOutDir: true,
      minify,
      rolldownOptions: minify ? {} : { output: { preserveModules: true, preserveModulesRoot: "/" } },
    },
  });
  // The page links /bench.css (not built by Vite): theme.css for every case, then the floor CSS.
  fs.writeFileSync(path.join(outDir, "bench.css"), await pageCss());
  return outDir;
}

async function serve(dir: string): Promise<http.Server> {
  const server = http.createServer((request, response) => {
    const name = new URL(request.url ?? "/", "http://localhost").pathname;
    const file = path.join(dir, path.normalize(name === "/" ? "index.html" : name));
    if (!file.startsWith(dir) || !fs.existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      "content-type": TYPES[path.extname(file)] ?? "application/octet-stream",
      "cross-origin-opener-policy": "same-origin",
      "cross-origin-embedder-policy": "require-corp",
    });
    response.end(fs.readFileSync(file));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server;
}

export async function openPage(minify: boolean): Promise<Host> {
  const server = await serve(await buildPage(minify));
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on("pageerror", (error) => {
    console.error(error);
  });
  page.on("console", (message) => {
    if (message.type() === "error") {
      console.error(message.text());
    }
  });
  const address = server.address();
  const port = typeof address === "object" && address !== null ? address.port : 0;
  await page.goto(`http://127.0.0.1:${port}/${QUICK ? "?quick" : ""}`);
  await page.waitForFunction(() => "bench" in globalThis);
  return {
    page,
    cdp: await page.context().newCDPSession(page),
    chromium: browser.version(),
    close: async () => {
      await browser.close();
      server.close();
    },
  };
}
