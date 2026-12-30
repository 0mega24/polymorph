import type { HeatmapDay } from "@omega24/polymorph/charts";

export const SESSIONS = [
  { name: "main", note: "3 windows, attached" },
  { name: "build", note: "1 window, cargo watch" },
  { name: "notes", note: "2 windows, idle 4h" },
  { name: "ssh-dev-01", note: "1 window, htop" },
] as const;

export const LOG = [
  "09:12 pnpm build ok",
  "09:14 e2e 212 passed",
  "09:20 push origin main",
  "09:31 deploy queued",
  "09:32 deploy ok",
] as const;

// A fixed pattern, so the picture is the same on every run (no Date, no random).
const LEVELS: readonly HeatmapDay["level"][] = [0, 1, 0, 3, 2, 0, 4, 1, 0, 2, 0, 0, 1, 3];

export const WEEKS: (HeatmapDay | null)[][] = Array.from({ length: 26 }, (_week, week) =>
  Array.from({ length: 7 }, (_day, day) => {
    const level = LEVELS[(week * 7 + day) % LEVELS.length] ?? 0;
    return { level, label: `${level} commits, week ${week + 1} day ${day + 1}` };
  }),
);

export const PANES = ["sessions", "log", "activity", "keys"] as const;
