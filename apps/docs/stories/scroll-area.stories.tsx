import { PolymorphProvider, ScrollArea } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  args: { "aria-label": "Activity" },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = Array.from({ length: 30 }, (_, index) => `Event ${String(index + 1)}`);
const cards = Array.from({ length: 10 }, (_, index) => `Card ${String(index + 1)}`);

export const Vertical: Story = {
  args: { className: "h-64 rounded-md border" },
  render: (args) => (
    <ScrollArea {...args}>
      <ul className="grid gap-2 p-4">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  args: { orientation: "horizontal", className: "rounded-md border" },
  render: (args) => (
    <ScrollArea {...args}>
      <div className="flex w-max gap-3 p-4">
        {cards.map((card) => (
          <div key={card} className="grid h-24 w-40 place-content-center rounded-md border">
            {card}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Both: Story = {
  args: { orientation: "both", className: "h-48 rounded-md border" },
  render: (args) => (
    <ScrollArea {...args}>
      <table className="w-[48rem] text-sm">
        <tbody>
          {items.slice(0, 12).map((item) => (
            <tr key={item}>
              {["Name", "Owner", "Region", "Status", "Updated", "Size"].map((cell) => (
                <td key={cell} className="border p-2">
                  {item} {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  ),
};

export const LongContent: Story = {
  args: { className: "h-40 rounded-md border" },
  render: (args) => (
    <ScrollArea {...args}>
      <p className="p-4 wrap-break-word">
        https://example.com/a/very/long/path/with/many/segments/that/never/ends/report-2026-12-12-final-v2.pdf{" "}
        {items.join(", ")}
      </p>
    </ScrollArea>
  ),
};

export const RightToLeft: Story = {
  args: { orientation: "horizontal", className: "rounded-md border" },
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <ScrollArea {...args} aria-label="النشاط">
          <div className="flex w-max gap-3 p-4">
            {cards.map((card) => (
              <div key={card} className="grid h-24 w-40 place-content-center rounded-md border">
                {card}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </PolymorphProvider>
  ),
};
