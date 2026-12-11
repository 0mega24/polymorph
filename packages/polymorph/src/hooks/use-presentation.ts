import { useMediaQuery } from "./use-media-query.ts";

/** How an adaptive overlay is shown. `auto` picks one from the viewport and pointer. */
export type Presentation = "auto" | "sheet" | "modal";

/** The `expanded` size class (52.5rem) with a mouse or trackpad. */
export const MODAL_QUERY = "(min-width: 52.5rem) and (pointer: fine)";

/**
 * Resolves `auto` to `modal` on expanded viewports with a fine pointer, otherwise `sheet`.
 * Server rendering and the first hydration pass give `sheet`, the compact form.
 */
export function usePresentation(presentation: Presentation): "sheet" | "modal" {
  const modal = useMediaQuery(MODAL_QUERY);
  if (presentation !== "auto") {
    return presentation;
  }
  return modal ? "modal" : "sheet";
}
