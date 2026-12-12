import { NOW } from "./format.ts";

export const AUTHORS = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson"] as const;
export const TOPICS = ["Release notes", "Style guide", "Pricing", "Onboarding", "Security"] as const;
const HOUR_MS = 3_600_000;
const MINUTE_MS = 60_000;
const NOW_MS = Date.parse(NOW);
const DRAFT_EVERY = 3;
const EVENT_GAP_MINUTES = 90;

export type Post = { id: string; title: string; status: "Draft" | "Published"; author: string; updated: string };

export const POSTS: readonly Post[] = Array.from({ length: 24 }, (_unused, index) => ({
  id: `post-${index + 1}`,
  title: `${TOPICS[index % TOPICS.length] ?? ""} ${String(index + 1)}`,
  status: index % DRAFT_EVERY === 0 ? "Draft" : "Published",
  author: AUTHORS[index % AUTHORS.length] ?? "",
  updated: new Date(NOW_MS - (index + 1) * 7 * HOUR_MS).toISOString(),
}));

export const EVENTS = Array.from({ length: 15 }, (_unused, index) => ({
  id: `event-${index + 1}`,
  title: `${AUTHORS[index % AUTHORS.length] ?? ""} edited ${TOPICS[index % TOPICS.length] ?? ""}`,
  date: new Date(NOW_MS - (index + 1) * EVENT_GAP_MINUTES * MINUTE_MS).toISOString(),
}));
