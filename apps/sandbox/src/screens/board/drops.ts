import { STATUSES } from "../../data.ts";
import type { Status, Task } from "../../data.ts";

/** Where a task lands: a column, above the task `before`, or at its end. */
export type Drop = { readonly status: Status; readonly before?: string | undefined };

export const handleId = (id: string): string => `move-${id}`;

/** Where an arrow key puts the task, among the tasks that show. */
export function dropForKey(key: string, task: Task, shown: readonly Task[]): Drop | undefined {
  const column = shown.filter((other) => other.status === task.status);
  const index = column.indexOf(task);
  const beside = (offset: number): Drop | undefined => {
    const status = STATUSES[STATUSES.indexOf(task.status) + offset];
    return status && { status };
  };
  switch (key) {
    case "ArrowUp": {
      return index > 0 ? { status: task.status, before: column[index - 1]?.id } : undefined;
    }
    case "ArrowDown": {
      return index < column.length - 1 ? { status: task.status, before: column[index + 2]?.id } : undefined;
    }
    case "ArrowLeft": {
      return beside(-1);
    }
    case "ArrowRight": {
      return beside(1);
    }
    default: {
      return undefined;
    }
  }
}
