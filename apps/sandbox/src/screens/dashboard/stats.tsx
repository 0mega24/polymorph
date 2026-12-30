import {
  Badge,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Grid,
  Progress,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import type { Status, Task } from "../../data.ts";
import { useTasks } from "../../tasks.ts";

type StatInfo = { title: string; value: string; note: string; progress: number; trend: string };

const points = (tasks: readonly Task[]): number => tasks.reduce((sum, task) => sum + task.points, 0);
const percent = (part: number, whole: number): number => (whole === 0 ? 0 : Math.round((part / whole) * 100));

function statsOf(tasks: readonly Task[]): StatInfo[] {
  const withStatus = (status: Status): Task[] => tasks.filter((task) => task.status === status);
  const done = withStatus("done");
  const review = withStatus("review").length;
  const blocked = withStatus("blocked").length;
  return [
    {
      title: "Release 2.4",
      value: `${percent(done.length, tasks.length)}%`,
      note: `${done.length} of ${tasks.length} tasks done`,
      progress: percent(done.length, tasks.length),
      trend: blocked === 0 ? "On track" : "At risk",
    },
    {
      title: "Points shipped",
      value: String(points(done)),
      note: `of ${points(tasks)} planned`,
      progress: percent(points(done), points(tasks)),
      trend: `${percent(points(done), points(tasks))}%`,
    },
    {
      title: "In review",
      value: String(review),
      note: review === 0 ? "Nothing waits on a reviewer" : "Waiting on a reviewer",
      progress: percent(review, tasks.length),
      trend: review === 0 ? "Clear" : "Steady",
    },
    {
      title: "Blocked",
      value: String(blocked),
      note: blocked === 0 ? "Nothing is stuck" : "Needs a decision today",
      progress: percent(blocked, tasks.length),
      trend: blocked === 0 ? "Clear" : "Action",
    },
  ];
}

export function StatCards(): ReactElement {
  return (
    <Grid min="xs" gap="md">
      {statsOf(useTasks()).map((stat) => (
        <Card key={stat.title}>
          <CardHeader>
            <CardDescription>{stat.title}</CardDescription>
            <CardTitle className="text-3xl tabular-nums">{stat.value}</CardTitle>
            <CardAction>
              <Badge variant={stat.trend === "Action" ? "destructive" : "secondary"}>{stat.trend}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Progress value={stat.progress} aria-label={`${stat.title} progress`} />
            <p className="text-sm text-muted-foreground">{stat.note}</p>
          </CardContent>
        </Card>
      ))}
    </Grid>
  );
}
