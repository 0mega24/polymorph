// Plain class strings: the parts have no variants. Styled by data attributes, so a theme can restyle them.
export const calendarClasses = {
  root: "w-fit max-w-full text-sm",
  header: "flex items-center justify-between gap-2 pb-2",
  caption: "text-center font-medium capitalize",
  nav: [
    "inline-flex size-9 items-center justify-center rounded-control outline-none hover:bg-accent hover:text-accent-foreground",
    "focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4",
    "hit-area",
  ],
  grid: "border-collapse",
  weekday: "size-9 p-0 text-xs font-normal text-muted-foreground",
  cell: "p-0 text-center",
  // `data-today` is not colour only: bold and underlined. A disabled day keeps its place for the arrow keys.
  day: [
    "hit-area inline-flex size-9 items-center justify-center rounded-control outline-none",
    "hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "data-today:font-semibold data-today:underline data-[in-range]:rounded-none data-[in-range]:bg-accent",
    "data-[in-range]:text-accent-foreground data-selected:bg-primary data-selected:text-primary-foreground",
    "data-selected:hover:bg-primary/90 aria-disabled:cursor-default aria-disabled:opacity-50",
    "aria-disabled:hover:bg-transparent",
  ],
} as const;
