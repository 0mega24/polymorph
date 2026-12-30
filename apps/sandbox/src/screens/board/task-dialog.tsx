import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  NativeSelect,
  NativeSelectOption,
  toast,
} from "@omega24/polymorph";
import { DatePicker } from "@omega24/polymorph/dates";
import { NumberInput } from "@omega24/polymorph/inputs";
import type { ReactElement } from "react";

import { PEOPLE, STATUS_LABEL, STATUSES } from "../../data.ts";
import type { Task } from "../../data.ts";
import { deleteTask, isStatus, saveTask } from "../../tasks.ts";

const MONTH_LABELS = { previousMonth: "Previous month", nextMonth: "Next month" };

function taskFrom(form: FormData, id: string): Task {
  const text = (name: string): string => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const status = text("status");
  return {
    id,
    title: text("title"),
    owner: text("owner"),
    status: isStatus(status) ? status : "todo",
    due: text("due"),
    points: Number(text("points")),
  };
}

function TaskFields({ task }: { readonly task: Task }): ReactElement {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="task-title">Title</FieldLabel>
        <Input id="task-title" name="title" defaultValue={task.title} required pattern=".*\S.*" maxLength={120} />
      </Field>
      <div className="grid gap-4 medium:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="task-status">Status</FieldLabel>
          <NativeSelect id="task-status" name="status" defaultValue={task.status}>
            {STATUSES.map((status) => (
              <NativeSelectOption key={status} value={status}>
                {STATUS_LABEL[status]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="task-owner">Owner</FieldLabel>
          <NativeSelect id="task-owner" name="owner" defaultValue={task.owner}>
            {PEOPLE.map((person) => (
              <NativeSelectOption key={person.id} value={person.id}>
                {person.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="task-due">Due</FieldLabel>
          <DatePicker
            id="task-due"
            name="due"
            defaultValue={task.due}
            placeholder="Pick a date"
            labels={MONTH_LABELS}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="task-points">Points</FieldLabel>
          <NumberInput
            id="task-points"
            name="points"
            defaultValue={task.points}
            min={0}
            max={21}
            required
            decrementLabel="Fewer points"
            incrementLabel="More points"
          />
        </Field>
      </div>
    </FieldGroup>
  );
}

type TaskDialogProps = {
  readonly task: Task;
  /** A task that is not on the board yet. */
  readonly isNew: boolean;
  readonly onClose: () => void;
};

/** Makes or edits a task: a bottom sheet on a phone, a dialog on a desktop. */
export function TaskDialog({ task, isNew, onClose }: TaskDialogProps): ReactElement {
  const remove = (): void => {
    const undo = deleteTask(task.id);
    onClose();
    toast(`${task.id} deleted`, { action: { label: "Undo", onClick: undo } });
  };
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isNew ? "New task" : "Edit task"}</DialogTitle>
          <DialogDescription>{task.id}</DialogDescription>
        </DialogHeader>
        <form
          id="task-form"
          onSubmit={(event) => {
            event.preventDefault();
            saveTask(taskFrom(new FormData(event.currentTarget), task.id));
            onClose();
          }}
        >
          <TaskFields task={task} />
        </form>
        <DialogFooter>
          {isNew ? null : (
            <Button variant="ghost" className="medium:me-auto" onClick={remove}>
              Delete
            </Button>
          )}
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="task-form">
            {isNew ? "Add task" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
