import { Button } from "@omega24/polymorph";
import { SiteHeader, SiteHeaderSheetMenu } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const LINKS = ["Product", "Docs", "Pricing", "Changelog"];

const meta = {
  title: "Layout/Site Header",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
  args: {
    brand: "Atlas",
    menuLabel: "Menu",
    nav: LINKS.map((link) => (
      <a key={link} href={`#${link}`}>
        {link}
      </a>
    )),
    actions: <Button size="sm">Sign in</Button>,
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoNav: Story = { args: { nav: undefined } };
export const SheetMenu: Story = {
  args: {
    menu: (
      <SiteHeaderSheetMenu label="Menu">
        {LINKS.map((link) => (
          <a key={link} href={`#${link}`}>
            {link}
          </a>
        ))}
      </SiteHeaderSheetMenu>
    ),
  },
};
export const LongContent: Story = {
  args: { brand: "A company name that is far too long for a header on a phone screen" },
};
export const RightToLeft: Story = {
  args: { brand: "أطلس", menuLabel: "القائمة" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
