// Browser metrics: mount, update (with React commits), hydrate and memory, from the built page in headless Chromium.
import type { Variant } from "./browser/main.tsx";
import { writeResult } from "./common.ts";
import { openPage } from "./host.ts";
import type { Host } from "./host.ts";

const MEMORY_CASES = ["button", "item", "field"];
const MEMORY_INSTANCES = 1000;
const COUNTS = [1, 100];

async function mountRows({ page }: Host, cases: { name: string; html: boolean }[]): Promise<unknown[]> {
  const rows = [];
  for (const { name, html } of cases) {
    const variants: Variant[] = html ? ["polymorph", "floor", "html", "static"] : ["polymorph", "floor", "static"];
    for (const variant of variants) {
      for (const count of COUNTS) {
        const stats = await page.evaluate(
          async (args) => {
            const result = await globalThis.bench.mount(...args);
            return result;
          },
          [name, variant, count] as const,
        );
        rows.push({ name, variant, count, ...stats });
      }
    }
  }
  return rows;
}

async function updateRows({ page }: Host, cases: { name: string; interactive: boolean }[]): Promise<unknown[]> {
  const rows = [];
  for (const { name } of cases.filter((item) => item.interactive)) {
    for (const variant of ["polymorph", "floor"] as const) {
      const stats = await page.evaluate(
        async (args) => {
          const result = await globalThis.bench.update(...args);
          return result;
        },
        [name, variant] as const,
      );
      rows.push({ name, variant, ...stats });
    }
  }
  return rows;
}

async function heap({ cdp }: Host): Promise<{ usedBytes: number; nodes: number }> {
  // Twice: the DOM node counter lags one collection behind the removal of the earlier instances.
  await cdp.send("HeapProfiler.collectGarbage");
  await cdp.send("HeapProfiler.collectGarbage");
  const { usedSize } = await cdp.send("Runtime.getHeapUsage");
  const { nodes } = await cdp.send("Memory.getDOMCounters");
  return { usedBytes: usedSize, nodes };
}

// Mounts and keeps the instances, so the difference of two heap readings is what they cost.
async function memoryRows(host: Host): Promise<unknown[]> {
  const rows = [];
  for (const name of MEMORY_CASES) {
    for (const variant of ["polymorph", "floor", "static"] as const) {
      const before = await heap(host);
      await host.page.evaluate(
        (args) => {
          globalThis.bench.keep(...args);
        },
        [name, variant, MEMORY_INSTANCES] as const,
      );
      const after = await heap(host);
      await host.page.evaluate(() => {
        globalThis.bench.clear();
      });
      rows.push({
        name,
        variant,
        instances: MEMORY_INSTANCES,
        heapBytesPerInstance: (after.usedBytes - before.usedBytes) / MEMORY_INSTANCES,
        domNodesPerInstance: (after.nodes - before.nodes) / MEMORY_INSTANCES,
      });
    }
  }
  return rows;
}

const host = await openPage(true);
const cases = await host.page.evaluate(() => globalThis.bench.list());
writeResult("browser", {
  chromium: host.chromium,
  cases: cases.map((item) => item.name),
  mount: await mountRows(host, cases),
  update: await updateRows(host, cases),
  hydrate: await host.page.evaluate(async () => {
    const result = await globalThis.bench.hydrate();
    return result;
  }),
  memory: await memoryRows(host),
});
await host.close();
