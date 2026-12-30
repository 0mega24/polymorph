import { Badge } from "@omega24/polymorph";
import { useState } from "react";
import type { KeyboardEvent, ReactElement, ReactNode } from "react";
import { flushSync } from "react-dom";

import { STATUS_LABEL, STATUSES } from "../../data.ts";
import type { Status, Task } from "../../data.ts";
import { moveTask } from "../../tasks.ts";
import { dropForKey, handleId } from "./drops.ts";
import type { Drop } from "./drops.ts";
import { TaskCard } from "./task-card.tsx";
import { useTaskDrag } from "./use-task-drag.ts";

type ColumnProps = {
  readonly status: Status;
  readonly count: number;
  /** A dragged task is over this column. */
  readonly over: boolean;
  readonly children: ReactNode;
};

function Column({ status, count, over, children }: ColumnProps): ReactElement {
  return (
    <section
      data-column={status}
      data-over={over || undefined}
      aria-labelledby={`column-${status}`}
      className="grid min-w-0 content-start gap-3 rounded-lg bg-muted/50 p-3 data-over:bg-accent"
    >
      <h2 id={`column-${status}`} className="flex items-center justify-between text-sm font-medium">
        {STATUS_LABEL[status]} <Badge variant="secondary">{count}</Badge>
      </h2>
      <ul className="grid min-h-12 content-start gap-2.5">{children}</ul>
    </section>
  );
}

type ColumnsProps = {
  /** The tasks that match the search. */
  readonly shown: readonly Task[];
  readonly onEdit: (task: Task) => void;
};

export function Columns({ shown, onEdit }: ColumnsProps): ReactElement {
  const [message, setMessage] = useState("");
  const move = (id: string, { status, before }: Drop): void => {
    moveTask(id, status, before);
    setMessage(`${id} is in ${STATUS_LABEL[status]}`);
  };
  const { drag, handlers } = useTaskDrag(move);
  const keyDown = (event: KeyboardEvent<HTMLElement>, task: Task): void => {
    const drop = dropForKey(event.key, task, shown);
    if (drop) {
      event.preventDefault();
      // In another column the card is a new element, so the focus goes to it by hand.
      flushSync(() => {
        move(task.id, drop);
      });
      document.querySelector<HTMLElement>(`#${handleId(task.id)}`)?.focus();
    }
  };
  const card = (task: Task): ReactElement => (
    <TaskCard
      key={task.id}
      task={task}
      dragging={drag?.id === task.id}
      dropAbove={drag?.drop?.before === task.id}
      onEdit={() => {
        onEdit(task);
      }}
      handle={{
        ...handlers(task.id),
        onKeyDown: (event) => {
          keyDown(event, task);
        },
      }}
    />
  );
  return (
    <>
      <p id="board-help" className="sr-only">
        Drag, or press an arrow key, to move the task.
      </p>
      <output className="sr-only">{message}</output>
      <div className="grid items-start gap-4 medium:grid-cols-2 xlarge:grid-cols-5">
        {STATUSES.map((status) => {
          const tasks = shown.filter((task) => task.status === status);
          return (
            <Column key={status} status={status} count={tasks.length} over={drag?.drop?.status === status}>
              {tasks.map((task) => card(task))}
            </Column>
          );
        })}
      </div>
    </>
  );
}
