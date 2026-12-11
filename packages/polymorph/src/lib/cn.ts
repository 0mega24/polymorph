// The class merger every component uses. Library code imports `cn` from here, never from tailwind-merge
// or clsx directly (enforced by lint). tailwind-merge is the merger most Tailwind apps already bundle,
// so apps share one copy with Polymorph.
import { extendTailwindMerge } from "tailwind-merge";

// Teach the merger Polymorph's own theme values so they override like built-in ones (e.g. font-heading vs font-sans).
/** Joins classes and resolves Tailwind conflicts (later wins). */
export const cn = /* @__PURE__ */ extendTailwindMerge<"safe-area">({
  extend: {
    theme: {
      font: ["heading"],
      radius: ["control", "marker", "chip"],
      shadow: ["card"],
      spacing: ["section", "gutter", "card"],
    },
    classGroups: { "safe-area": ["pt-safe", "pb-safe", "px-safe", "p-safe"] },
  },
});
