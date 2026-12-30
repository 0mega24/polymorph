import { DatedList, DatedRow } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/DatedList",
  component: DatedList,
} satisfies Meta<typeof DatedList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DatedList>
      <DatedRow href="#a" date="Jun 30" title="Small multiples for release health" meta="Essay" />
      <DatedRow href="#b" date="May 11" title="Notes on a 4K status wall" meta="Note" />
      <DatedRow href="#c" date="Mar 02" title="Undo is a feature, not a bug fix" meta="Essay" />
    </DatedList>
  ),
};
export const WithText: Story = {
  render: () => (
    <DatedList>
      <DatedRow
        href="#a"
        date="2026"
        title="Lisbon bus timetable"
        text="Live departures for 600 stops, readable at arm's length."
        meta="Design + front end"
      />
      <DatedRow href="#b" date="2025" title="Atlas release desk" text="One board from phone to 4K." meta="Product" />
    </DatedList>
  ),
};
export const LongContent: Story = {
  render: () => (
    <DatedList>
      <DatedRow
        href="#a"
        date="Nov 12, 2026"
        title="A title long enough that it has to wrap onto a second line on a phone screen"
        text="And a line of text under it that is just as long as the title above it, to check wrapping."
        meta="14 minutes of reading time"
      />
    </DatedList>
  ),
};
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <DatedList>
        <DatedRow href="#a" date="٣٠ يونيو" title="مضاعفات صغيرة لصحة الإصدار" meta="مقال" />
      </DatedList>
    </div>
  ),
};
