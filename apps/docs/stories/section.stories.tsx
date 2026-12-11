import { Eyebrow, Section, SectionRail } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Section",
  component: Section,
  args: { children: <p>Section content</p> },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Alt: Story = { args: { tone: "alt" } };
export const Band: Story = { args: { tone: "band" } };

export const Tones: Story = {
  render: () => (
    <>
      {(["default", "alt", "band"] as const).map((tone) => (
        <Section key={tone} tone={tone} className="px-4 medium:px-6">
          <Eyebrow>{tone}</Eyebrow>
          <p>Muted text keeps its contrast on every tone.</p>
        </Section>
      ))}
    </>
  ),
};

export const Rail: Story = {
  render: () => (
    <Section className="px-4 medium:px-6">
      <SectionRail label="01 · Principles">
        <p>The label sits in a left column when the preset gives the rail a width, and stacks above otherwise.</p>
      </SectionRail>
    </Section>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Section tone="alt" className="px-4 medium:px-6">
      <SectionRail label="A rail label that is much longer than a rail is meant to be">
        <p>{"Long body text. ".repeat(60)}</p>
      </SectionRail>
    </Section>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Section tone="band" className="px-4 medium:px-6">
        <SectionRail label="المبادئ">
          <p>نص المحتوى</p>
        </SectionRail>
      </Section>
    </div>
  ),
};
