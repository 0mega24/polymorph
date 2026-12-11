import { variants } from "../../lib/variants.ts";

// Menus sit on --popover, which presets may invert (dark menus on a light page). Only --popover-foreground is
// contrast-checked against it, so muted and destructive text are mixed from it instead of using their own tokens.
const ITEM = [
  "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none",
  "focus:bg-popover-foreground/10 data-disabled:pointer-events-none data-disabled:opacity-50",
  // 44px rows on touch screens; dense rows with a mouse.
  "pointer-coarse:min-h-11 [&_svg]:pointer-events-none [&_svg]:shrink-0",
];
const SURFACE = [
  "z-50 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground",
  "origin-(--radix-dropdown-menu-content-transform-origin) backdrop-blur-(--pm-surface-blur)",
];

export const dropdownMenuVariants = variants({
  slots: {
    content: [...SURFACE, "max-h-(--radix-dropdown-menu-content-available-height) shadow-md"],
    subContent: [...SURFACE, "shadow-lg"],
    item: ITEM,
    option: [...ITEM, "ps-8"],
    indicator: "pointer-events-none absolute start-2 flex size-3.5 items-center justify-center",
    label: "px-2 py-1.5 text-sm font-medium",
    separator: "-mx-1 my-1 h-px bg-border",
    shortcut: "ms-auto text-xs tracking-widest text-popover-foreground/70 pointer-coarse:hidden",
    subTrigger: [...ITEM, "data-[state=open]:bg-popover-foreground/10"],
    chevron: "ms-auto size-4 rtl:rotate-180",
  },
  variants: {
    variant: {
      default: {},
      destructive: { item: "text-[color-mix(in_oklch,var(--destructive)_45%,var(--popover-foreground))]" },
    },
    inset: { true: { item: "ps-8", label: "ps-8", subTrigger: "ps-8" } },
  },
  defaultVariants: { variant: "default" },
});
