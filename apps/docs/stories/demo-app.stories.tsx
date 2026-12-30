import { Toaster, TooltipProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { App } from "../../sandbox/src/app.tsx";

// The sandbox demo app, screen by screen, so the device matrix and preset sweep test a real app. The toolbar sets the theme here; in
// the real page (`/atlas/` beside this Storybook) the Theme button does.
function DemoApp({ route }: { route: "dashboard" | "board" | "inbox" | "settings" | "landing" }) {
  return (
    <TooltipProvider>
      <div className="-m-4">
        <App route={route} instant />
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

const meta = {
  title: "Demo/Atlas",
  component: DemoApp,
  tags: ["page"],
} satisfies Meta<typeof DemoApp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dashboard: Story = { args: { route: "dashboard" } };
export const Board: Story = { args: { route: "board" } };
export const Inbox: Story = { args: { route: "inbox" } };
export const Settings: Story = { args: { route: "settings" } };
export const Landing: Story = { args: { route: "landing" } };
