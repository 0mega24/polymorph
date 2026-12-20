import { Status } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Status",
  component: Status,
  args: { state: "down", children: "down 12m" },
} satisfies Meta<typeof Status>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllStates: Story = {
  render: () => (
    <ul className="flex flex-col gap-2">
      <li>
        <Status state="ok">api up</Status>
      </li>
      <li>
        <Status state="warn">db slow</Status>
      </li>
      <li>
        <Status state="down">worker down 12m</Status>
      </li>
      <li>
        <Status state="unknown">cache unknown</Status>
      </li>
      <li>
        <Status state="off">vm-03 off</Status>
      </li>
      <li>
        <Status state="pending">deploy pending</Status>
      </li>
    </ul>
  ),
};
export const IconOnly: Story = { args: { iconOnly: true } };
export const LongContent: Story = {
  decorators: [
    (Story) => (
      <div className="w-48">
        <Story />
      </div>
    ),
  ],
  args: { children: "worker-eu-west-2 has been unreachable since the last deploy finished" },
};
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
