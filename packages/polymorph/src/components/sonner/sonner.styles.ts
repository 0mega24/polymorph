import { variants } from "../../lib/variants.ts";

// sonner injects unlayered CSS, which beats Tailwind's layered utilities, so overrides need `!`.
// Colours come from the toaster's --normal-* variables (set to the preset's popover tokens in sonner.tsx).
export const toasterVariants = variants({
  slots: {
    toast: "text-sm!",
    description: "text-popover-foreground/70!",
    // 44px buttons on touch screens; sonner's 24px stays with a mouse.
    actionButton: "pointer-coarse:h-11! pointer-coarse:px-4!",
    cancelButton: "bg-popover-foreground/10! pointer-coarse:h-11! pointer-coarse:px-4!",
    closeButton: "hit-area",
  },
});
