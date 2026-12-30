import { CodeBlock, Prose, PullQuote, Sidenote } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Prose",
  component: Prose,
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Prose {...args}>
      <p>
        Good long-form text keeps a readable measure and a steady rhythm. This paragraph is long enough to wrap onto
        several lines at any width.
      </p>
      <Sidenote>An aside that sits inline here and moves into the margin under some shapes.</Sidenote>
      <PullQuote cite="Ada">The point of a system is that you stop thinking about it.</PullQuote>
      <CodeBlock aria-label="Install command">pnpm add @omega24/polymorph</CodeBlock>
    </Prose>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Prose {...args}>
      <p>{"Words that keep going. ".repeat(80)}</p>
      <CodeBlock aria-label="Long line">{`const aVeryLongLine = ${"'x' + ".repeat(20)}'end';`}</CodeBlock>
      <PullQuote>A quote without a cite line.</PullQuote>
    </Prose>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Prose {...args}>
        <p>نص طويل يحافظ على مقياس مقروء وإيقاع ثابت.</p>
        <Sidenote>ملاحظة جانبية</Sidenote>
        <PullQuote cite="علياء">اقتباس بارز</PullQuote>
      </Prose>
    </div>
  ),
};
