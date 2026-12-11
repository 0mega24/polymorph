import { decode } from "./codec.ts";
import { toCss } from "./css.ts";
import { presetSelector } from "./preset-selector.ts";

/**
 * Applies a preset at runtime to `el` and everything inside it (default: the whole page).
 * Injects one <style> per code, scoped by a `data-pm-preset` attribute, so presets can be
 * switched live or mixed per section. Fonts are not loaded here; the CLI installs them.
 */
export function applyPreset(code: string, el: HTMLElement = document.documentElement): void {
  const cfg = decode(code);
  if (!cfg) {
    throw new Error(`Invalid Polymorph preset code: ${code}`);
  }
  const id = `pm-preset-${code}`;
  if (!document.querySelector(`#${id}`)) {
    const style = document.createElement("style");
    style.id = id;
    style.textContent = toCss(cfg, presetSelector(code));
    document.head.append(style);
  }
  el.dataset["pmPreset"] = code;
}
