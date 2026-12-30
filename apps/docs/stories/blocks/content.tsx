import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  PaginationControl,
  ScrollArea,
} from "@omega24/polymorph";
import { RelativeTime } from "@omega24/polymorph/dates";
import { useState } from "react";
import type { ReactElement } from "react";

import { ContentFilters } from "./content-filters.tsx";
import type { Columns } from "./content-filters.tsx";
import { ContentTable } from "./content-table.tsx";
import { NOW } from "./format.ts";
import { EVENTS, POSTS } from "./posts.ts";
import { BlockCard } from "./shared.tsx";

const PAGE_SIZE = 8;

/** The app keeps the filters, the selection and the page; every filter change goes back to page 1. */
export function ContentBlock(): ReactElement {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [columns, setColumns] = useState<Columns>({ author: true, updated: true });
  const matches = POSTS.filter(
    (post) =>
      post.title.toLowerCase().includes(query.trim().toLowerCase()) && (status === "All" || post.status === status),
  );
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const rows = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  let all: boolean | "indeterminate" = selected.size > 0 ? "indeterminate" : false;
  if (selected.size === POSTS.length) {
    all = true;
  }
  return (
    <BlockCard title="Content" description={`${String(selected.size)} of ${String(POSTS.length)} posts selected.`}>
      <ContentFilters
        query={query}
        onQuery={(next) => {
          setQuery(next);
          setPage(1);
        }}
        status={status}
        onStatus={(next) => {
          setStatus(next);
          setPage(1);
        }}
        columns={columns}
        onColumns={setColumns}
      />
      <ContentTable
        rows={rows}
        columns={columns}
        selected={selected}
        all={all}
        onAll={(on) => {
          setSelected(on ? new Set(POSTS.map((post) => post.id)) : new Set());
        }}
        onRow={(id, on) => {
          setSelected(new Set(on ? [...selected, id] : [...selected].filter((item) => item !== id)));
        }}
      />
      <PaginationControl
        aria-label="Post pages"
        count={pages}
        page={Math.min(page, pages)}
        onPageChange={setPage}
        labels={{ previous: "Back", next: "Next", more: "More pages" }}
      />
    </BlockCard>
  );
}

function EventRow({ title, date }: { title: string; date: string }): ReactElement {
  return (
    <Item size="sm">
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription>
          <RelativeTime date={date} now={NOW} locale="en" />
        </ItemDescription>
      </ItemContent>
    </Item>
  );
}

export function ActivityBlock(): ReactElement {
  return (
    <BlockCard title="Activity" description="The latest edits.">
      <ScrollArea aria-label="Activity" className="h-64">
        <ItemGroup>
          {EVENTS.map((event) => (
            <EventRow key={event.id} title={event.title} date={event.date} />
          ))}
        </ItemGroup>
      </ScrollArea>
    </BlockCard>
  );
}
