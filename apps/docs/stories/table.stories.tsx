import {
  PolymorphProvider,
  Status,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@omega24/polymorph";
import { Sparkline } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Table",
  component: Table,
  args: { scrollLabel: "Invoices" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const invoices = [
  { id: "INV001", status: "Paid", method: "Credit card", amount: "$250.00" },
  { id: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { id: "INV003", status: "Unpaid", method: "Bank transfer", amount: "$350.00" },
  { id: "INV004", status: "Paid", method: "Credit card", amount: "$450.00" },
];

function Invoices() {
  return (
    <>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => (
          <TableRow key={invoice.id} data-state={index === 1 ? "selected" : undefined}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-end">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-end">$1,200.00</TableCell>
        </TableRow>
      </TableFooter>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <Table scrollLabel="Invoices">
      <Invoices />
    </Table>
  ),
};

const vms = [
  { name: "web-01", state: "running", cpu: [12, 18, 15, 30, 42, 38] },
  { name: "db-01", state: "running", cpu: [60, 62, 58, 71, 69, 74] },
  { name: "batch-01", state: "stopped", cpu: [0, 0, 0, 0, 0, 0] },
];

export const Compact: Story = {
  render: () => (
    <Table scrollLabel="Virtual machines" size="sm">
      <TableHeader>
        <TableRow>
          <TableHead>VM</TableHead>
          <TableHead>State</TableHead>
          <TableHead>CPU, last 6 samples</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vms.map(({ name, state, cpu }) => (
          <TableRow key={name} className={state === "stopped" ? "text-muted-foreground" : undefined}>
            <TableCell>{name}</TableCell>
            <TableCell>
              <Status state={state === "stopped" ? "off" : "ok"}>{state}</Status>
            </TableCell>
            <TableCell>
              <Sparkline points={cpu} label={`${name} CPU, last ${cpu.length} samples`} className="w-24" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

const columns = [
  "Region",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Total",
  "Change",
];
const regions = ["North America", "South America", "Europe", "Middle East", "Africa", "Asia Pacific", "Oceania"];

function RevenueTable({ sticky }: { sticky: boolean }) {
  return (
    <Table scrollLabel="Revenue by region" stickyFirstColumn={sticky}>
      <TableCaption>Monthly revenue by region, in thousands.</TableCaption>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column} className={column === "Region" ? undefined : "text-end"}>
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {regions.map((region, row) => (
          <TableRow key={region}>
            <TableCell className="font-medium">{region}</TableCell>
            {columns.slice(1).map((column, col) => (
              <TableCell key={column} className="text-end tabular-nums">
                {((row + 3) * (col + 7) * 13) % 997}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** Fifteen columns: scrolls sideways inside its own container on phones, fits on 1440p and 4K. */
export const WideTable: Story = { render: () => <RevenueTable sticky={false} /> };

export const StickyFirstColumn: Story = { render: () => <RevenueTable sticky /> };

export const LongContent: Story = {
  render: () => (
    <Table scrollLabel="People">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Ada Lovelace</TableCell>
          <TableCell className="min-w-64 whitespace-normal">
            Wrote what is often called the first computer program, for Charles Babbage&apos;s Analytical Engine, and saw
            that the machine could act on things other than numbers.
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>A_very_long_unbroken_identifier_that_scrolls_inside_the_table_container</TableCell>
          <TableCell>Short</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Table scrollLabel="الفواتير" stickyFirstColumn>
          <TableHeader>
            <TableRow>
              <TableHead>الفاتورة</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>الطريقة</TableHead>
              <TableHead className="text-end">المبلغ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>INV001</TableCell>
              <TableCell>مدفوعة</TableCell>
              <TableCell>بطاقة ائتمان</TableCell>
              <TableCell className="text-end">250.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </PolymorphProvider>
  ),
};
