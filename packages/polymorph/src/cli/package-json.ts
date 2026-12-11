import fs from "node:fs";
import path from "node:path";

import { CliError } from "./env.ts";
import type { PackageManager } from "./env.ts";

export type PolymorphSettings = { readonly preset?: string; readonly css?: string };
export type PackageJson = {
  readonly path: string;
  readonly text: string;
  readonly data: Record<string, unknown>;
};

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function readPackageJson(cwd: string): PackageJson {
  const file = path.join(cwd, "package.json");
  if (!fs.existsSync(file)) {
    throw new CliError(`No package.json in ${cwd}. Run this from your app's folder.`);
  }
  const text = fs.readFileSync(file, "utf8");
  const data: unknown = JSON.parse(text);
  if (!isRecord(data)) {
    throw new CliError(`${file} is not a JSON object.`);
  }
  return { path: file, text, data };
}

/** Writes package.json back, keeping its indentation. */
export function writePackageJson(pkg: PackageJson, data: Record<string, unknown>): void {
  const indent = /^(?<indent>[ \t]+)"/mu.exec(pkg.text)?.groups?.["indent"] ?? "  ";
  fs.writeFileSync(pkg.path, `${JSON.stringify(data, null, indent)}\n`);
}

export function settingsOf(pkg: PackageJson): PolymorphSettings {
  const raw = pkg.data["polymorph"];
  if (!isRecord(raw)) {
    return {};
  }
  const { preset, css } = raw;
  return {
    ...(typeof preset === "string" && { preset }),
    ...(typeof css === "string" && { css }),
  };
}

/** Names of all dependencies and devDependencies. */
export function installedPackages(pkg: PackageJson): ReadonlySet<string> {
  const names = ["dependencies", "devDependencies"].flatMap((field) => {
    const deps = pkg.data[field];
    return isRecord(deps) ? Object.keys(deps) : [];
  });
  return new Set(names);
}

const LOCKFILES: readonly (readonly [string, PackageManager])[] = [
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["package-lock.json", "npm"],
];

/** Finds the package manager from the nearest lockfile (walks up for monorepos). */
export function detectPackageManager(cwd: string): PackageManager {
  for (let dir = cwd; ; dir = path.dirname(dir)) {
    const found = LOCKFILES.find(([file]) => fs.existsSync(path.join(dir, file)));
    if (found) {
      return found[1];
    }
    if (path.dirname(dir) === dir) {
      return "npm";
    }
  }
}
