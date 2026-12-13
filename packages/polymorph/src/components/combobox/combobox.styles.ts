import { variants } from "../../lib/variants.ts";

// Named for the listbox, not the combobox: Command imports it too. Menus sit on --popover, so the active row
// mixes from --popover-foreground (see dropdown-menu.styles.ts).
export const listboxVariants = variants({
  slots: {
    content: "w-(--radix-popover-trigger-width) p-1",
    list: "max-h-(--radix-popover-content-available-height) overflow-y-auto",
    group: "not-has-[[role=option]]:hidden",
    groupLabel: "px-2 py-1.5 text-xs font-medium text-popover-foreground/70",
    item: [
      "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 ps-8 pe-2 text-sm outline-none select-none",
      "aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-popover-foreground/10",
      // 44px rows on touch screens; dense rows with a mouse.
      "pointer-coarse:min-h-11 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    ],
    indicator: "pointer-events-none absolute start-2 flex size-3.5 items-center justify-center",
    empty: "px-2 py-6 text-center text-sm text-popover-foreground/70",
  },
});
