import { variants } from "../../lib/variants.ts";

// Direct children of a horizontal field: the label takes the free space; a checkbox or radio next to a
// label plus description lines up with the label's first line.
const horizontal = [
  "flex-row items-center [&>[data-slot=field-label]]:flex-auto",
  "has-[>[data-slot=field-content]]:items-start",
  "has-[>[data-slot=field-content]]:[&>[role=checkbox]]:mt-px has-[>[data-slot=field-content]]:[&>[role=radio]]:mt-px",
];

export const fieldVariants = variants({
  base: "group/field flex w-full min-w-0 gap-3 has-[[aria-invalid=true]]:text-destructive data-[invalid=true]:text-destructive",
  variants: {
    orientation: {
      vertical: "flex-col [&>*]:w-full [&>.sr-only]:w-auto",
      horizontal,
      // Label above in a narrow field group, beside the control once the group is at least 28rem wide.
      responsive: [
        "flex-col [&>*]:w-full [&>.sr-only]:w-auto",
        "@md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>*]:w-auto",
        "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:items-start",
      ],
    },
  },
  defaultVariants: { orientation: "vertical" },
});
