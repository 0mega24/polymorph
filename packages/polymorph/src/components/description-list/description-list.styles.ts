// Container queries style descendants only, so the list keeps its columns and each part spans them.
export const descriptionListBase = "group/description-list @container/description-list grid gap-x-6 gap-y-2";

export const descriptionListOrientation = {
  horizontal: "grid-cols-[minmax(8rem,max-content)_minmax(0,1fr)]",
  vertical: "grid-cols-1",
} as const;
