import {
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Input Group",
  component: InputGroup,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupInput aria-label="Search" type="search" placeholder="Search…" />
      <InputGroupAddon>
        <Icon name="search" className="size-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
    </InputGroup>
  ),
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = {
  render: () => (
    <InputGroup disabled data-disabled>
      <InputGroupInput aria-label="Amount" defaultValue="120" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>EUR</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" aria-invalid defaultValue="not a url" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const WithButtons: Story = {
  render: () => (
    <div className="grid gap-4">
      <InputGroup>
        <InputGroupInput aria-label="Invite link" readOnly defaultValue="https://example.com/invite/8f3k2" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy link">
            <Icon name="copy" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Coupon code" placeholder="Coupon code" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default" size="sm">
            Apply
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const WithTextarea: Story = {
  render: () => (
    <InputGroup>
      <InputGroupTextarea aria-label="Message" placeholder="Ask, search or chat…" />
      <InputGroupAddon align="block-end" className="border-t">
        <InputGroupText>0 / 280</InputGroupText>
        <InputGroupButton variant="default" size="sm" className="ms-auto">
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const LongContent: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://subdomain.example-company.com/</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Path" defaultValue="projects/a-very-long-project-name/settings/advanced" />
    </InputGroup>
  ),
};

export const RTL: Story = {
  render: () => (
    <InputGroup dir="rtl">
      <InputGroupInput aria-label="بحث" placeholder="بحث…" />
      <InputGroupAddon>
        <Icon name="search" className="size-4" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="sm">مسح</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};
