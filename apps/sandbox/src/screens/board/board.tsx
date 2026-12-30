import {
  Button,
  Cluster,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Stack,
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { formatDay, personById } from "../../data.ts";
import type { Task } from "../../data.ts";
import { nextTaskId, useTasks } from "../../tasks.ts";
import { Columns } from "./columns.tsx";
import { TaskDialog } from "./task-dialog.tsx";

const newTask = (tasks: readonly Task[]): Task => ({
  id: nextTaskId(tasks),
  title: "",
  owner: "ana",
  status: "todo",
  due: "",
  points: 1,
});

function matches(task: Task, query: string): boolean {
  const text = [task.id, task.title, personById(task.owner)?.name, formatDay(task.due)].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/u)
    .every((word) => text.includes(word));
}

export function Board(): ReactElement {
  const tasks = useTasks();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Task>();
  const shown = tasks.filter((task) => matches(task, query.trim()));
  return (
    <Stack gap="md">
      <Cluster gap="sm" justify="between">
        <InputGroup className="w-full max-w-sm flex-1">
          <InputGroupAddon>
            <Icon name="search" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search tasks"
            placeholder="Search title, owner or date"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
          />
        </InputGroup>
        <Button
          onClick={() => {
            setEditing(newTask(tasks));
          }}
        >
          <Icon name="plus" /> New task
        </Button>
      </Cluster>
      {shown.length === 0 && query !== "" ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No task matches “{query}”</EmptyTitle>
            <EmptyDescription>Search looks at the title, the owner, the number and the date.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Columns shown={shown} onEdit={setEditing} />
      )}
      {editing ? (
        <TaskDialog
          task={editing}
          isNew={!tasks.some((task) => task.id === editing.id)}
          onClose={() => {
            setEditing(undefined);
          }}
        />
      ) : null}
    </Stack>
  );
}
