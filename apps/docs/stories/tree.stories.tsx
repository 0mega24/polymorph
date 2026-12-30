import { Tree, TreeItem } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const meta = {
  title: "Components/Tree",
  component: Tree,
  args: { "aria-label": "Repository" },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tree {...args}>
      <TreeItem value="src" label="src" defaultExpanded>
        <TreeItem value="src/index.ts" label="index.ts" />
        <TreeItem value="src/app.tsx" label="app.tsx" />
      </TreeItem>
      <TreeItem value="docs" label="docs">
        <TreeItem value="docs/guide.md" label="guide.md" />
      </TreeItem>
      <TreeItem value="README.md" label="README.md" />
    </Tree>
  ),
};

function Selection(): ReactElement {
  const [value, setValue] = useState("src/index.ts");
  return (
    <div className="flex flex-col gap-3">
      <Tree aria-label="Repository" value={value} onValueChange={setValue}>
        <TreeItem value="src" label="src" defaultExpanded>
          <TreeItem value="src/index.ts" label="index.ts" />
          <TreeItem value="src/app.tsx" label="app.tsx" />
        </TreeItem>
        <TreeItem value="README.md" label="README.md" />
      </Tree>
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
    </div>
  );
}

export const WithSelection: Story = { render: () => <Selection /> };

const deepNames = [
  "packages",
  "a-folder-with-a-very-long-name-that-has-to-truncate",
  "nested",
  "another-deeply-nested-folder-with-a-long-name",
];

// Folders nest one inside the other, so the story builds the chain instead of writing six levels of JSX.
let deepTree: ReactElement = (
  <TreeItem value="file" label="a-file-with-a-really-long-name-that-does-not-fit-on-a-phone.config.ts" />
);
for (const name of deepNames.toReversed()) {
  deepTree = (
    <TreeItem value={name} label={name} defaultExpanded>
      {deepTree}
    </TreeItem>
  );
}

export const LongContent: Story = {
  render: (args) => (
    <div className="w-72">
      <Tree {...args}>{deepTree}</Tree>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Tree {...args} aria-label="المستودع">
        <TreeItem value="src" label="المصدر" defaultExpanded>
          <TreeItem value="index" label="الفهرس.ts" />
          <TreeItem value="app" label="التطبيق.tsx" />
        </TreeItem>
        <TreeItem value="docs" label="الوثائق">
          <TreeItem value="guide" label="الدليل.md" />
        </TreeItem>
        <TreeItem value="readme" label="اقرأني.md" />
      </Tree>
    </div>
  ),
};
