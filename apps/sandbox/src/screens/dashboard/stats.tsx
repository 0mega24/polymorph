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

import { TASKS } from "../../data.ts";

const done = TASKS.filter((task) => task.status === "done");
const points = (tasks: readonly { points: number }[]): number => tasks.reduce((sum, task) => sum + task.points, 0);

const STATS = [
  {
    title: "Release 2.4",
    value: `${Math.round((done.length / TASKS.length) * 100)}%`,
    note: `${done.length} of ${TASKS.length} tasks done`,
    progress: (done.length / TASKS.length) * 100,
    trend: "On track",
  },
  {
    title: "Points shipped",
    value: String(points(done)),
    note: `of ${points(TASKS)} planned`,
    progress: (points(done) / points(TASKS)) * 100,
    trend: "+12%",
  },
  {
    title: "In review",
    value: String(TASKS.filter((task) => task.status === "review").length),
    note: "Waiting on a reviewer",
    progress: 40,
    trend: "Steady",
  },
  {
    title: "Blocked",
    value: String(TASKS.filter((task) => task.status === "blocked").length),
    note: "Needs a decision today",
    progress: 10,
    trend: "Action",
  },
] as const;

export function StatCards(): ReactElement {
  return (
    <Grid min="xs" gap="md">
      {STATS.map((stat) => (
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
