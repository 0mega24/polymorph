import fs from "node:fs";
import path from "node:path";

import { decode } from "../preset/codec.ts";
import { toCss } from "../preset/css.ts";
import type { PresetConfig } from "../preset/fields.ts";
import { fontPackages } from "../preset/fonts.ts";
import { CliError } from "./env.ts";
import type { Env } from "./env.ts";
import {
  detectPackageManager,
  installedPackages,
  readPackageJson,
  settingsOf,
  writePackageJson,
} from "./package-json.ts";

const ICON_PACKAGES: Record<PresetConfig["iconLibrary"], readonly string[]> = {
  none: [],
  lucide: ["lucide-react"],
  tabler: ["@tabler/icons-react"],
  phosphor: ["@phosphor-icons/react"],
  heroicons: ["@heroicons/react"],
  radix: ["@radix-ui/react-icons"],
  hugeicons: ["@hugeicons/react", "@hugeicons/core-free-icons"],
  remix: ["@remixicon/react"],
};

export type ApplyOptions = {
  readonly css?: string | undefined;
  readonly install?: boolean | undefined;
  readonly extraPackages?: readonly string[];
};

function packagesFor(cfg: PresetConfig): string[] {
  return [...fontPackages(cfg), ...ICON_PACKAGES[cfg.iconLibrary]];
}

/** polymorph.css: font imports first (CSS requires @import before rules), then the preset. */
function presetFile(cfg: PresetConfig): string {
  const imports = fontPackages(cfg).map((pkg) => `@import "${pkg}";`);
  return (imports.length > 0 ? `${imports.join("\n")}\n\n` : "") + toCss(cfg);
}

function installMissing(env: Env, missing: readonly string[], install: boolean): void {
  if (missing.length === 0) {
    return;
  }
  const pm = detectPackageManager(env.cwd);
  if (install) {
    env.install(pm, missing, env.cwd);
  } else {
    env.log(`Install these yourself: ${pm} add ${missing.join(" ")}`);
  }
}

/** Packages the previous preset needed that the new one doesn't. Never removed automatically: the app may use them directly. */
function unusedPackages(previous: PresetConfig, wanted: readonly string[], have: ReadonlySet<string>): string[] {
  return packagesFor(previous).filter((name) => !wanted.includes(name) && have.has(name));
}

function logFollowUps(env: Env, cfg: PresetConfig, unused: readonly string[]): void {
  if (cfg.iconLibrary !== "none") {
    const lib = cfg.iconLibrary;
    env.log(
      `Icons: wrap your app in <PolymorphProvider icons={${lib}}>, with import { ${lib} } from "@omega24/polymorph/icons/${lib}".`,
    );
  }
  if (unused.length > 0) {
    env.log(`No longer needed by the preset (remove if nothing else uses them): ${unused.join(" ")}`);
  }
}

export function apply(env: Env, code: string, options: ApplyOptions = {}): void {
  const cfg = decode(code);
  if (!cfg) {
    throw new CliError(`"${code}" is not a valid Polymorph preset code.`);
  }
  const pkg = readPackageJson(env.cwd);
  const settings = settingsOf(pkg);
  const css = options.css ?? settings.css ?? "src/polymorph.css";
  fs.mkdirSync(path.dirname(path.join(env.cwd, css)), { recursive: true });
  fs.writeFileSync(path.join(env.cwd, css), presetFile(cfg));
  writePackageJson(pkg, { ...pkg.data, polymorph: { ...settings, preset: code, css } });
  env.log(`Wrote ${css} (preset ${code}).`);

  const have = installedPackages(pkg);
  const wanted = [...(options.extraPackages ?? []), ...packagesFor(cfg)];
  installMissing(
    env,
    wanted.filter((name) => !have.has(name)),
    options.install ?? true,
  );
  const previous = settings.preset === undefined ? undefined : decode(settings.preset);
  logFollowUps(env, cfg, previous ? unusedPackages(previous, wanted, have) : []);
}
