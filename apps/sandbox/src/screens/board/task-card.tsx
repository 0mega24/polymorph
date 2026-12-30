import { Avatar, AvatarFallback, Button, Icon } from "@omega24/polymorph";
import type { ComponentProps, ReactElement } from "react";

import { formatDay, personById } from "../../data.ts";
import type { Task } from "../../data.ts";
import { handleId } from "./drops.ts";

type TaskCardProps = {
  readonly task: Task;
  readonly dragging: boolean;
  /** The dragged task lands above this one. */
  readonly dropAbove: boolean;
  readonly onEdit: () => void;
  readonly handle: ComponentProps<typeof Button>;
};

export function TaskCard({ task, dragging, dropAbove, onEdit, handle }: TaskCardProps): ReactElement {
  const owner = personById(task.owner);
  return (
    <li
      data-task={task.id}
      data-dragging={dragging || undefined}
      data-drop-above={dropAbove || undefined}
      className="relative flex scroll-my-24 items-start rounded-lg border bg-card text-card-foreground shadow-xs data-dragging:z-10 data-dragging:shadow-lg data-drop-above:before:absolute data-drop-above:before:inset-x-0 data-drop-above:before:-top-1.5 data-drop-above:before:h-0.5 data-drop-above:before:rounded-full data-drop-above:before:bg-primary"
    >
      <button
        type="button"
        onClick={onEdit}
        className="grid min-w-0 flex-1 gap-2 rounded-lg p-3 text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="text-sm font-medium wrap-anywhere">{task.title}</span>
        <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Avatar className="size-6">
            <AvatarFallback className="text-[10px]">{owner?.initials}</AvatarFallback>
          </Avatar>
          <span>{task.id}</span>
          <span>{task.points} pt</span>
          <span>{formatDay(task.due)}</span>
        </span>
      </button>
      <Button
        id={handleId(task.id)}
        variant="ghost"
        size="sm"
        className="m-1 shrink-0 cursor-grab touch-none px-2 text-muted-foreground active:cursor-grabbing"
        aria-label={`Move ${task.title}`}
        aria-describedby="board-help"
        {...handle}
      >
        <Icon name="grip-vertical" />
      </Button>
    </li>
  );
}
