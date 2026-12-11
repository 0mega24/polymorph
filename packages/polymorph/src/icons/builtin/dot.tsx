import type { ReactElement } from "react";

export const dot = (cx: number, cy: number): ReactElement => (
  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" fill="currentColor" />
);
