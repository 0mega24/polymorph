import { Badge, DescriptionDetails, DescriptionList, DescriptionTerm, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/DescriptionList",
  component: DescriptionList,
  render: (args) => (
    <DescriptionList {...args}>
      <DescriptionTerm>Number</DescriptionTerm>
      <DescriptionDetails>INV-2026-0042</DescriptionDetails>
      <DescriptionTerm>Date</DescriptionTerm>
      <DescriptionDetails>12 December 2026</DescriptionDetails>
      <DescriptionTerm>Amount</DescriptionTerm>
      <DescriptionDetails>1,240.00 EUR</DescriptionDetails>
      <DescriptionTerm>Status</DescriptionTerm>
      <DescriptionDetails>
        <Badge>Paid</Badge>
      </DescriptionDetails>
    </DescriptionList>
  ),
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Vertical: Story = { args: { orientation: "vertical" } };

export const SeveralDetails: Story = {
  render: (args) => (
    <DescriptionList {...args}>
      <DescriptionTerm>Email</DescriptionTerm>
      <DescriptionDetails>ada@example.com</DescriptionDetails>
      <DescriptionDetails>ada.lovelace@example.org</DescriptionDetails>
      <DescriptionTerm>Phone</DescriptionTerm>
      <DescriptionDetails>+44 20 7946 0000</DescriptionDetails>
    </DescriptionList>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <DescriptionList {...args}>
      <DescriptionTerm>A term with a rather long name that wraps</DescriptionTerm>
      <DescriptionDetails>
        https://example.com/a/very/long/path/with/many/segments/that/never/ends/report-2026-12-12-final-v2.pdf
      </DescriptionDetails>
    </DescriptionList>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <DescriptionList {...args}>
          <DescriptionTerm>الخطة</DescriptionTerm>
          <DescriptionDetails>احترافي، سنوي</DescriptionDetails>
          <DescriptionTerm>الحالة</DescriptionTerm>
          <DescriptionDetails>مدفوع</DescriptionDetails>
        </DescriptionList>
      </div>
    </PolymorphProvider>
  ),
};
