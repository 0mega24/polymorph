import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Icon,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

const repos = ["@radix-ui/primitives", "@radix-ui/colors", "@stitches/react"];

function Repositories({ open }: { open: boolean }) {
  return (
    <Collapsible defaultOpen={open} className="grid max-w-md gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-semibold">Starred repositories</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <Icon name="chevron-down" />
            Toggle
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 font-mono text-sm">{repos[0]}</div>
      <CollapsibleContent className="grid gap-2">
        {repos.slice(1).map((repo) => (
          <div key={repo} className="rounded-md border px-4 py-2 font-mono text-sm">
            {repo}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export const Default: Story = { render: () => <Repositories open={false} /> };
export const Open: Story = { render: () => <Repositories open /> };

export const LongContent: Story = {
  render: () => (
    <Collapsible defaultOpen className="grid max-w-xl gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="w-fit">
          Hide details
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="min-w-0 text-sm wrap-break-word">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. A_long_unbroken_token_that_must_wrap_rather_than_overflow_the_page_on_small_screens_at_all.
      </CollapsibleContent>
    </Collapsible>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Collapsible defaultOpen className="grid max-w-md gap-2">
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="w-fit">
              إظهار التفاصيل
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="text-sm">تفاصيل إضافية هنا.</CollapsibleContent>
        </Collapsible>
      </div>
    </PolymorphProvider>
  ),
};
