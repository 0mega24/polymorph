import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  ToggleGroup,
  ToggleGroupItem,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { InStory } from "../in-story.tsx";

const FILTERS = ["All", "Published", "Draft"] as const;
export type Columns = { author: boolean; updated: boolean };

type ContentFiltersProps = {
  query: string;
  onQuery: (query: string) => void;
  status: string;
  onStatus: (status: string) => void;
  columns: Columns;
  onColumns: (columns: Columns) => void;
};

function ColumnsMenu({ columns, onColumns }: Pick<ContentFiltersProps, "columns" | "onColumns">): ReactElement {
  return (
    <InStory>
      {(container) => (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Columns
              <Icon name="chevron-down" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" container={container}>
            <DropdownMenuCheckboxItem
              checked={columns.author}
              onCheckedChange={(on) => {
                onColumns({ ...columns, author: on });
              }}
            >
              Author
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={columns.updated}
              onCheckedChange={(on) => {
                onColumns({ ...columns, updated: on });
              }}
            >
              Updated
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </InStory>
  );
}

/** Search, status and column choice of the content table. */
export function ContentFilters(props: ContentFiltersProps): ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <InputGroup className="min-w-40 flex-1">
        <InputGroupInput
          aria-label="Search posts"
          placeholder="Search posts"
          value={props.query}
          onChange={(event) => {
            props.onQuery(event.target.value);
          }}
        />
        <InputGroupAddon>
          <Icon name="search" className="size-4" />
        </InputGroupAddon>
      </InputGroup>
      <ToggleGroup
        type="single"
        aria-label="Status"
        value={props.status}
        onValueChange={(next) => {
          props.onStatus(next === "" ? "All" : next);
        }}
      >
        {FILTERS.map((filter) => (
          <ToggleGroupItem key={filter} value={filter}>
            {filter}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ColumnsMenu columns={props.columns} onColumns={props.onColumns} />
    </div>
  );
}
