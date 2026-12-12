import { Tag } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const noop = (): void => {
  // The story only shows the button.
};

const meta = {
  title: "Components/Tag",
  component: Tag,
  args: { children: "design" },
} satisfies Meta<typeof Tag>;

function RemovableTags(): ReactElement {
  const [tags, setTags] = useState(["design", "code", "docs", "release"]);
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag
          key={tag}
          variant="secondary"
          removeLabel={`Remove ${tag}`}
          onRemove={() => {
            setTags((all) => all.filter((name) => name !== tag));
          }}
        >
          {tag}
        </Tag>
      ))}
    </div>
  );
}

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { onRemove: noop, removeLabel: "Remove design" } };

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["default", "secondary", "destructive", "brand", "signal", "muted", "outline"] as const).map((variant) => (
        <Tag key={variant} variant={variant} onRemove={noop} removeLabel={`Remove ${variant}`}>
          {variant}
        </Tag>
      ))}
    </div>
  ),
};

export const Removable: Story = {
  render: () => <RemovableTags />,
};

export const LongContent: Story = {
  render: () => (
    <div className="w-48">
      <Tag variant="outline" onRemove={noop} removeLabel="Remove">
        A tag with far more text than a tag should hold, cut with an ellipsis
      </Tag>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" className="flex gap-2">
      <Tag onRemove={noop} removeLabel="إزالة">
        تصميم
      </Tag>
      <Tag variant="outline">تجريبي</Tag>
    </div>
  ),
};
