import { Badge } from "@omega24/polymorph";
import type { ReactElement } from "react";

import { STATUS_LABEL } from "../../data.ts";
import type { Status } from "../../data.ts";

const VARIANT = {
  todo: "outline",
  done: "secondary",
  "in-progress": "outline",
  review: "default",
  blocked: "destructive",
} as const;

export function StatusBadge({ status }: { status: Status }): ReactElement {
  return <Badge variant={VARIANT[status]}>{STATUS_LABEL[status]}</Badge>;
}
