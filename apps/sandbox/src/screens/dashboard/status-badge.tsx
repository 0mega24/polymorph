import { Badge } from "@omega24/polymorph";
import type { ReactElement } from "react";

import type { Status } from "../../data.ts";

const LABEL: Record<Status, string> = {
  done: "Done",
  "in-progress": "In progress",
  review: "In review",
  blocked: "Blocked",
};
const VARIANT = { done: "secondary", "in-progress": "outline", review: "default", blocked: "destructive" } as const;

export function StatusBadge({ status }: { status: Status }): ReactElement {
  return <Badge variant={VARIANT[status]}>{LABEL[status]}</Badge>;
}
