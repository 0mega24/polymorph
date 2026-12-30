import { Button, Field, FieldDescription, FieldLabel } from "@omega24/polymorph";
import { TagsInput } from "@omega24/polymorph/inputs";
import type { TagsInputProps } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

type Args = Partial<Omit<TagsInputProps, "value" | "onValueChange">> & { initial?: string[] };

const NONE: string[] = [];

function Controlled({ initial = NONE, ...props }: Args): ReactElement {
  const [value, setValue] = useState(initial);
  return (
    <TagsInput
      value={value}
      onValueChange={setValue}
      removeLabel={(tag) => `Remove ${tag}`}
      countLabel={(count) => `${count} tags`}
      {...props}
    />
  );
}

function PostedForm(): ReactElement {
  const [posted, setPosted] = useState("");
  return (
    <form
      className="flex max-w-md flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setPosted(JSON.stringify(new FormData(event.currentTarget).getAll("tags")));
      }}
    >
      <Controlled aria-label="Tags" name="tags" initial={["design", "news"]} />
      <Button type="submit" className="self-start">
        Post
      </Button>
      <output className="text-sm text-muted-foreground">{posted}</output>
    </form>
  );
}

const meta = {
  title: "Forms/Tags Input",
  component: Controlled,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Controlled>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="tags">Tags</FieldLabel>
      <Controlled id="tags" name="tags" placeholder="Add a tag" initial={["design", "news", "code"]} />
      <FieldDescription>Press Enter or a comma to add a tag.</FieldDescription>
    </Field>
  ),
};

export const WithSuggestions: Story = {
  args: {
    "aria-label": "Tags",
    placeholder: "Add a tag",
    suggestions: ["design", "news", "release"],
    initial: ["design"],
  },
};

export const Disabled: Story = { args: { "aria-label": "Tags", disabled: true, initial: ["design", "news"] } };

export const Invalid: Story = { args: { "aria-label": "Tags", "aria-invalid": true, initial: ["not an email"] } };

export const LongTags: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-56">
        <Story />
      </div>
    ),
  ],
  args: {
    "aria-label": "Tags",
    initial: ["a tag with far more text than a tag should hold", "design", "news", "release", "code", "docs", "review"],
  },
};

export const InForm: Story = { render: () => <PostedForm /> };

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Controlled aria-label="وسوم" placeholder="أضف وسما" initial={["تصميم", "أخبار"]} />
    </div>
  ),
};
