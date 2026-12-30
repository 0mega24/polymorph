// Sample data for the demo: a small product team shipping a release.

export type Person = { readonly id: string; readonly name: string; readonly role: string; readonly initials: string };
export const STATUSES = ["todo", "in-progress", "review", "blocked", "done"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Readonly<Record<Status, string>> = {
  todo: "To do",
  "in-progress": "In progress",
  review: "In review",
  blocked: "Blocked",
  done: "Done",
};
export type Task = {
  readonly id: string;
  readonly title: string;
  readonly owner: string;
  readonly status: Status;
  /** ISO date. */
  readonly due: string;
  readonly points: number;
};
export type Message = {
  readonly id: string;
  readonly from: string;
  readonly subject: string;
  readonly preview: string;
  readonly body: readonly string[];
  readonly time: string;
  readonly unread: boolean;
  readonly label?: "release" | "design" | "support";
};

export const PEOPLE: readonly Person[] = [
  { id: "ana", name: "Ana Okafor", role: "Product lead", initials: "AO" },
  { id: "ben", name: "Ben Larsen", role: "Frontend", initials: "BL" },
  { id: "chi", name: "Chiara Rossi", role: "Design", initials: "CR" },
  { id: "dev", name: "Dev Patel", role: "Backend", initials: "DP" },
  { id: "eli", name: "Eli Moreau", role: "QA", initials: "EM" },
];

export const personById = (id: string): Person | undefined => PEOPLE.find((person) => person.id === id);

const dayFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });

/** "2026-11-07" as "Nov 7". An empty or broken date gives an empty text. */
export function formatDay(iso: string): string {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? "" : dayFormat.format(time);
}

export const TASKS: readonly Task[] = [
  { id: "T-145", title: "Offline mode for the inbox", owner: "dev", status: "todo", due: "2026-11-12", points: 5 },
  { id: "T-144", title: "Share a view as a link", owner: "ben", status: "todo", due: "2026-11-11", points: 3 },
  {
    id: "T-142",
    title: "Bottom sheet for filters on phones",
    owner: "ben",
    status: "in-progress",
    due: "2026-11-07",
    points: 5,
  },
  { id: "T-139", title: "Billing page redesign", owner: "chi", status: "review", due: "2026-11-06", points: 8 },
  { id: "T-137", title: "Rate-limit the export API", owner: "dev", status: "blocked", due: "2026-11-05", points: 3 },
  {
    id: "T-133",
    title: "Keyboard shortcuts for the board",
    owner: "ben",
    status: "done",
    due: "2026-11-04",
    points: 3,
  },
  {
    id: "T-131",
    title: "Regression suite for checkout",
    owner: "eli",
    status: "in-progress",
    due: "2026-11-08",
    points: 5,
  },
  { id: "T-128", title: "Release notes for 2.4", owner: "ana", status: "done", due: "2026-11-03", points: 2 },
  {
    id: "T-126",
    title: "4K layout for the analytics view",
    owner: "chi",
    status: "in-progress",
    due: "2026-11-10",
    points: 8,
  },
  {
    id: "T-121",
    title: "Migrate sessions to the new store",
    owner: "dev",
    status: "done",
    due: "2026-11-02",
    points: 13,
  },
];

export const MESSAGES: readonly Message[] = [
  {
    id: "m1",
    from: "ana",
    subject: "Release 2.4 go/no-go",
    preview: "We're green on everything except the export rate limit…",
    body: [
      "We're green on everything except the export rate limit. Dev thinks it lands tomorrow morning.",
      "If it slips, I'd ship 2.4 without the new export and follow up in 2.4.1. Thoughts before 3pm?",
    ],
    time: "9:41",
    unread: true,
    label: "release",
  },
  {
    id: "m2",
    from: "chi",
    subject: "Billing redesign ready for review",
    preview: "Figma link plus a phone and 4K pass of every state…",
    body: [
      "The billing redesign is ready. I did a phone pass and a 4K pass of every state, including empty and error.",
      "Main open question: should plan comparison be a table on desktop and cards on phones?",
    ],
    time: "Yesterday",
    unread: true,
    label: "design",
  },
  {
    id: "m3",
    from: "eli",
    subject: "Checkout regression found",
    preview: "Safari 18 on iPhone drops the promo code after…",
    body: [
      "Safari 18 on iPhone drops the promo code after the address step. Reproduced on two devices.",
      "Steps are in the ticket. Not a blocker for 2.4, but it should go in 2.4.1.",
    ],
    time: "Mon",
    unread: false,
    label: "support",
  },
  {
    id: "m4",
    from: "dev",
    subject: "Session store migration done",
    preview: "All traffic is on the new store since 06:00…",
    body: [
      "All traffic is on the new store since 06:00. p95 latency is down 38%. Old store is read-only until Friday.",
    ],
    time: "Mon",
    unread: false,
  },
];
