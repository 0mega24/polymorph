export const scrollAreaBase =
  "overscroll-contain [scrollbar-color:var(--color-border)_transparent] [scrollbar-width:thin] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export const scrollAreaOrientation = {
  vertical: "overflow-x-hidden overflow-y-auto",
  horizontal: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
} as const;
