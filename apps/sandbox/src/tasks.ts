// The task list of the app: one saved array. The order in the array is the order in each column.
import { STATUSES, TASKS } from "./data.ts";
import type { Status, Task } from "./data.ts";
import { saved } from "./saved.ts";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export const isStatus = (value: unknown): value is Status => STATUSES.some((status) => status === value);

const isTask = (value: unknown): value is Task =>
  isRecord(value) &&
  ["id", "title", "owner", "due"].every((key) => typeof value[key] === "string") &&
  typeof value["points"] === "number" &&
  isStatus(value["status"]);

const store = saved<readonly Task[]>("atlas-tasks", (stored) =>
  Array.isArray(stored) && stored.every((task) => isTask(task)) ? stored : TASKS,
);

export const useTasks = store.use;

/** Adds the task, or replaces the one with the same id. */
export function saveTask(task: Task): void {
  const tasks = store.get();
  const known = tasks.some((other) => other.id === task.id);
  store.set(known ? tasks.map((other) => (other.id === task.id ? task : other)) : [...tasks, task]);
}

/** Deletes a task and returns the undo. */
export function deleteTask(id: string): () => void {
  const before = store.get();
  const index = before.findIndex((task) => task.id === id);
  const task = before[index];
  store.set(before.filter((other) => other.id !== id));
  return () => {
    if (task) {
      store.set(store.get().toSpliced(index, 0, task));
    }
  };
}

/** Puts a task in a column, above the task `before`, or at the end. */
export function moveTask(id: string, status: Status, before?: string): void {
  const tasks = store.get();
  const task = tasks.find((other) => other.id === id);
  if (!task || before === id) {
    return;
  }
  const rest = tasks.filter((other) => other.id !== id);
  const index = rest.findIndex((other) => other.id === before);
  store.set(rest.toSpliced(index === -1 ? rest.length : index, 0, { ...task, status }));
}

export function nextTaskId(tasks: readonly Task[]): string {
  return `T-${Math.max(100, ...tasks.map((task) => Number(task.id.slice(2)) || 0)) + 1}`;
}
