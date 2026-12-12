import {
  PolymorphProvider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSelectCell,
  TableSortHead,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const meta = {
  title: "Components/Table Data",
  component: Table,
  args: { scrollLabel: "People" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const people = Array.from({ length: 30 }, (_unused, index) => ({
  id: `user-${index + 1}`,
  name: ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson", "Edsger Dijkstra"][index % 5] ?? "",
  role: index % 3 === 0 ? "Admin" : "Editor",
}));

type DataTableProps = {
  sort?: "ascending" | "descending";
  text?: { name: string; role: string; ascending: string; descending: string; all: string; select: string };
};

const english = {
  name: "Name",
  role: "Role",
  ascending: "Sort by name, A to Z",
  descending: "Sort by name, Z to A",
  all: "Select all rows",
  select: "Select",
};

// The app keeps the data and the selection; the sort links go to the server (here: anchors).
function DataTable({ sort, text = english }: DataTableProps): ReactElement {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(["user-2"]));
  const some = selected.size > 0 ? "indeterminate" : false;
  const all = selected.size === people.length ? true : some;
  const toggle = (id: string, on: boolean): void => {
    setSelected(new Set(on ? [...selected, id] : [...selected].filter((item) => item !== id)));
  };
  return (
    <Table scrollLabel="People" stickyHeader stickyFirstColumn>
      <TableHeader>
        <TableRow>
          <TableSelectCell
            head
            aria-label={text.all}
            checked={all}
            onCheckedChange={(on) => {
              setSelected(on === true ? new Set(people.map((person) => person.id)) : new Set());
            }}
          />
          <TableSortHead
            sort={sort}
            hrefs={{ ascending: "#sort=name", descending: "#sort=-name" }}
            labels={{ ascending: text.ascending, descending: text.descending }}
          >
            {text.name}
          </TableSortHead>
          <TableHead>{text.role}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => (
          <TableRow key={person.id} data-state={selected.has(person.id) ? "selected" : undefined}>
            <TableSelectCell
              aria-label={`${text.select} ${person.name}`}
              checked={selected.has(person.id)}
              onCheckedChange={(on) => {
                toggle(person.id, on === true);
              }}
            />
            <TableCell className="font-medium">{person.name}</TableCell>
            <TableCell>{person.role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Sort links, row selection and a sticky header; the header stays in view while the 30 rows scroll. */
export const SortedAscending: Story = { render: () => <DataTable sort="ascending" /> };

export const SortedDescending: Story = { render: () => <DataTable sort="descending" /> };

export const Unsorted: Story = { render: () => <DataTable /> };

export const LongContent: Story = {
  render: () => (
    <DataTable
      sort="ascending"
      text={{ ...english, name: "Full legal name as it appears on the contract", role: "Role in this workspace" }}
    />
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <DataTable
          sort="descending"
          text={{
            name: "الاسم",
            role: "الدور",
            ascending: "ترتيب حسب الاسم تصاعديًا",
            descending: "ترتيب حسب الاسم تنازليًا",
            all: "تحديد كل الصفوف",
            select: "تحديد",
          }}
        />
      </div>
    </PolymorphProvider>
  ),
};
