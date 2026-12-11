// Shared look of the text controls (Input, Textarea, NativeSelect). Text is 16px on touch screens, because
// iOS Safari zooms into smaller text, and a denser 14px with a mouse.
export const textControl = [
  "w-full min-w-0 rounded-control border border-input bg-transparent px-3 text-base shadow-xs outline-none pointer-fine:text-sm",
  "transition-[color,box-shadow] selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground",
  "dark:bg-input/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
  "disabled:cursor-not-allowed disabled:opacity-50",
];

/** Single-line control height: 36px with a mouse, a 44px tap target on touch. */
export const controlHeight = "h-9 pointer-coarse:h-11";
