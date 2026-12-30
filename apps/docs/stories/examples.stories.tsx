import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Center,
  Cluster,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Grid,
  Heading,
  Input,
  NativeSelect,
  NativeSelectOption,
  SidebarLayout,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omega24/polymorph";
import { SiteHeader } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Composition examples: several parts together, the way an app uses them.
const meta = {
  title: "Examples",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Form: Story = {
  render: () => (
    <form
      className="max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <FieldSet>
        <FieldLegend>Profile</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="example-name">Name</FieldLabel>
            <Input id="example-name" autoComplete="name" />
          </Field>
          <Field>
            <FieldLabel htmlFor="example-email">Email</FieldLabel>
            <Input id="example-email" type="email" autoComplete="email" />
            <FieldDescription>We send receipts to this address.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="example-plan">Plan</FieldLabel>
            <NativeSelect id="example-plan" defaultValue="pro">
              <NativeSelectOption value="free">Free</NativeSelectOption>
              <NativeSelectOption value="pro">Pro</NativeSelectOption>
              <NativeSelectOption value="team">Team</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Cluster>
            <Button type="submit">Save</Button>
            <Button type="reset" variant="outline">
              Reset
            </Button>
          </Cluster>
        </FieldGroup>
      </FieldSet>
    </form>
  ),
};

const ORDERS = [
  { id: "A-1024", customer: "Ada Lovelace", status: "Paid", total: "$250.00" },
  { id: "A-1025", customer: "Alan Turing", status: "Pending", total: "$150.00" },
  { id: "A-1026", customer: "Grace Hopper", status: "Refunded", total: "$350.00" },
  { id: "A-1027", customer: "Edsger Dijkstra", status: "Paid", total: "$450.00" },
] as const;
const STATUS = { Paid: "brand", Pending: "muted", Refunded: "signal" } as const;

export const DataTable: Story = {
  render: () => (
    <Stack>
      <Cluster justify="between">
        <Heading level={2}>Orders</Heading>
        <Input aria-label="Filter orders" placeholder="Filter" className="max-w-xs" />
      </Cluster>
      <Table scrollLabel="Orders">
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-end">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ORDERS.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>
                <Badge variant={STATUS[order.status]}>{order.status}</Badge>
              </TableCell>
              <TableCell className="text-end">{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Cluster justify="end">
        <Button variant="outline" size="sm">
          Previous
        </Button>
        <Button variant="outline" size="sm">
          Next
        </Button>
      </Cluster>
    </Stack>
  ),
};

const NAV = ["Product", "Docs", "Pricing"].map((link) => (
  <a key={link} href={`#${link}`}>
    {link}
  </a>
));

export const SiteHeaderAndHero: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="-m-4">
      <SiteHeader brand="Atlas" menuLabel="Menu" nav={NAV} actions={<Button size="sm">Sign in</Button>} />
      <Center className="py-16">
        <Stack gap="lg">
          <Heading level={1}>Plan, track and ship</Heading>
          <p>One workspace for the whole team, on a phone or a 4K screen.</p>
          <Cluster>
            <Button>Start free</Button>
            <Button variant="outline">Book a demo</Button>
          </Cluster>
        </Stack>
      </Center>
    </div>
  ),
};

const PANELS = ["Revenue", "Orders", "Customers", "Refunds"];

export const PageLayout: Story = {
  render: () => (
    <SidebarLayout>
      <nav aria-label="Sections" className="rounded-md border p-4">
        <Stack gap="sm">
          {["Overview", "Reports", "Settings"].map((item) => (
            <a key={item} href={`#${item}`} className="flex min-h-11 items-center pointer-fine:min-h-6">
              {item}
            </a>
          ))}
        </Stack>
      </nav>
      <Stack>
        <Heading level={1}>Overview</Heading>
        <Grid min="sm">
          {PANELS.map((panel) => (
            <Card key={panel}>
              <CardHeader>
                <CardTitle>{panel}</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>No change from the month before.</CardContent>
            </Card>
          ))}
        </Grid>
      </Stack>
    </SidebarLayout>
  ),
};
