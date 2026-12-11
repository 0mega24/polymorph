import {
  AppShell,
  AppShellAside,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavItem,
  Button,
  Icon,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const NAV = [
  { label: "Home", icon: "panel-left" },
  { label: "Search", icon: "search" },
  { label: "Calendar", icon: "calendar" },
  { label: "More", icon: "more-horizontal" },
] as const;

function Shell({ withAside = false }: { withAside?: boolean }) {
  return (
    <AppShell className="-m-4">
      <AppShellHeader>
        <h1 className="flex-1 text-lg">Projects</h1>
        <Button size="sm">New project</Button>
      </AppShellHeader>
      <AppShellNav>
        {NAV.map((item, i) => (
          <AppShellNavItem key={item.label} href={`#${item.label}`} icon={<Icon name={item.icon} />} active={i === 0}>
            {item.label}
          </AppShellNavItem>
        ))}
      </AppShellNav>
      <AppShellMain className="p-4">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))] gap-4">
          {Array.from({ length: 12 }, (_, i) => (
            <article key={i} className="rounded-lg border p-4">
              <h2 className="font-heading">Project {i + 1}</h2>
              <p className="text-sm text-muted-foreground">Updated {i + 1} days ago</p>
            </article>
          ))}
        </div>
      </AppShellMain>
      {withAside ? (
        <AppShellAside className="p-4">
          <h2 className="font-heading">Details</h2>
          <p className="text-sm text-muted-foreground">Shown beside the content on 1440p and 4K screens.</p>
        </AppShellAside>
      ) : null}
    </AppShell>
  );
}

const meta = {
  title: "Layout/AppShell",
  component: Shell,
  tags: ["page"],
} satisfies Meta<typeof Shell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithInspector: Story = { args: { withAside: true } };
