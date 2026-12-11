import { variants } from "../../lib/variants.ts";

// Neighbours overlap by 1px so borders don't double; the group's 1px start padding absorbs the first child's
// offset, so nothing pokes outside the group. Horizontal groups wrap onto further rows in narrow containers.
export const buttonGroupVariants = variants({
  base: [
    "flex w-fit max-w-full min-w-0 items-stretch [&>*]:focus-visible:relative [&>*]:focus-visible:z-10",
    "has-[>[data-slot=button-group]]:gap-2 [&>input]:flex-1",
    // Short labels ("1", "B") still give a 44px-wide tap target on touch.
    "pointer-coarse:[&>button]:min-w-11",
  ],
  variants: {
    orientation: {
      horizontal:
        "flex-wrap gap-y-1 ps-px [&>*]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none",
      vertical:
        "flex-col pt-px [&>*]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});
