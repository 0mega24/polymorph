import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSelectCell,
  TableSortHead,
} from "@omega24/polymorph";
import { RelativeTime } from "@omega24/polymorph/dates";
import type { ReactElement } from "react";

import type { Columns } from "./content-filters.tsx";
import { NOW } from "./format.ts";
import type { Post } from "./posts.ts";

const sortLabels = (name: string): { ascending: string; descending: string } => ({
  ascending: `Sort by ${name}, low to high`,
  descending: `Sort by ${name}, high to low`,
});

type ContentTableProps = {
  rows: readonly Post[];
  columns: Columns;
  selected: ReadonlySet<string>;
  /** "indeterminate" when some rows are selected. */
  all: boolean | "indeterminate";
  onAll: (on: boolean) => void;
  onRow: (id: string, on: boolean) => void;
};

function PostRow({
  post,
  columns,
  selected,
  onRow,
}: Pick<ContentTableProps, "columns" | "onRow"> & { post: Post; selected: boolean }): ReactElement {
  return (
    <TableRow data-state={selected ? "selected" : undefined}>
      <TableSelectCell
        aria-label={`Select ${post.title}`}
        checked={selected}
        onCheckedChange={(on) => {
          onRow(post.id, on === true);
        }}
      />
      <TableCell className="font-medium">{post.title}</TableCell>
      <TableCell>
        <Badge variant={post.status === "Draft" ? "muted" : "brand"}>{post.status}</Badge>
      </TableCell>
      {columns.author ? <TableCell>{post.author}</TableCell> : null}
      {columns.updated ? (
        <TableCell>
          <RelativeTime date={post.updated} now={NOW} locale="en" />
        </TableCell>
      ) : null}
    </TableRow>
  );
}

/** The sort heads are links, as in the Table Data story: the server would sort. */
export function ContentTable({ rows, columns, selected, all, onAll, onRow }: ContentTableProps): ReactElement {
  return (
    <Table scrollLabel="Posts">
      <TableHeader>
        <TableRow>
          <TableSelectCell
            head
            aria-label="Select all posts"
            checked={all}
            onCheckedChange={(on) => {
              onAll(on === true);
            }}
          />
          <TableSortHead hrefs={{ ascending: "#sort=title", descending: "#sort=-title" }} labels={sortLabels("title")}>
            Title
          </TableSortHead>
          <TableHead>Status</TableHead>
          {columns.author ? <TableHead>Author</TableHead> : null}
          {columns.updated ? (
            <TableSortHead
              hrefs={{ ascending: "#sort=updated", descending: "#sort=-updated" }}
              labels={sortLabels("updated")}
            >
              Updated
            </TableSortHead>
          ) : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-muted-foreground">
              No post matches.
            </TableCell>
          </TableRow>
        ) : null}
        {rows.map((post) => (
          <PostRow key={post.id} post={post} columns={columns} selected={selected.has(post.id)} onRow={onRow} />
        ))}
      </TableBody>
    </Table>
  );
}
