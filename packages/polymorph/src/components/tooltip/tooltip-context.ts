import { createContext } from "react";

/** Lets TooltipTrigger toggle its Tooltip on tap (coarse pointers), which Radix's hover tooltip doesn't do. */
export type TooltipToggle = { readonly open: boolean; readonly setOpen: (open: boolean) => void };

export const TooltipToggleContext = createContext<TooltipToggle | null>(null);
