import {
  Avatar,
  AvatarFallback,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { formatDay, personById } from "../../data.ts";
import type { Task } from "../../data.ts";
import { useTasks } from "../../tasks.ts";
import { StatusBadge } from "./status-badge.tsx";

function OwnerCell({ ownerId }: { ownerId: string }): ReactElement {
  const owner = personById(ownerId);
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <Avatar className="size-6">
        <AvatarFallback className="text-[10px]">{owner?.initials}</AvatarFallback>
      </Avatar>
      {owner?.name}
    </span>
  );
}

function TaskTable({ tasks }: { tasks: readonly Task[] }): ReactElement {
  return (
    <Table stickyFirstColumn scrollLabel="Tasks" aria-label="Tasks">
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-end">Points</TableHead>
          <TableHead>Due</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell className="min-w-56 font-medium">{task.title}</TableCell>
            <TableCell>
              <OwnerCell ownerId={task.owner} />
            </TableCell>
            <TableCell>
              <StatusBadge status={task.status} />
            </TableCell>
            <TableCell className="text-end tabular-nums">{task.points}</TableCell>
            <TableCell className="whitespace-nowrap">{formatDay(task.due)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function ActivityCard(): ReactElement {
  const tasks = useTasks();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Release work</CardTitle>
        <CardDescription>Scrolls sideways on phones; the task column stays pinned.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="open">
          <TabsList aria-label="Task filter">
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="done">Done</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
          <TabsContent value="open">
            <TaskTable tasks={tasks.filter((task) => task.status !== "done")} />
          </TabsContent>
          <TabsContent value="done">
            <TaskTable tasks={tasks.filter((task) => task.status === "done")} />
          </TabsContent>
          <TabsContent value="all">
            <TaskTable tasks={tasks} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
