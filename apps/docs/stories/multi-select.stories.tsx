import { Field, FieldLabel, PolymorphProvider } from "@omega24/polymorph";
import { ComboboxContent, ComboboxGroup, ComboboxInput, ComboboxItem, MultiSelect } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

const PEOPLE = ["Ana", "Ben", "Cy", "Dee", "Eli", "Fay", "Gus"];
const NONE: string[] = [];

type ExampleProps = { initial?: string[]; grouped?: boolean; disabled?: boolean; labels?: string[] };

function Example({ initial = NONE, grouped = false, disabled = false, labels = PEOPLE }: ExampleProps): ReactElement {
  const [value, setValue] = useState(initial);
  const items = labels.map((label) => (
    <ComboboxItem key={label} value={label}>
      {label}
    </ComboboxItem>
  ));
  return (
    <InStory>
      {(container) => (
        <Field className="max-w-sm">
          <FieldLabel htmlFor="multi-select-story">Invite people</FieldLabel>
          <MultiSelect value={value} onValueChange={setValue} disabled={disabled}>
            <ComboboxInput id="multi-select-story" placeholder="Search people..." />
            <ComboboxContent container={container} emptyText="No one found.">
              {grouped ? (
                <>
                  <ComboboxGroup label="Design">{items.slice(0, 3)}</ComboboxGroup>
                  <ComboboxGroup label="Engineering">{items.slice(3)}</ComboboxGroup>
                </>
              ) : (
                items
              )}
            </ComboboxContent>
          </MultiSelect>
        </Field>
      )}
    </InStory>
  );
}

const meta = {
  title: "Forms/MultiSelect",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ManyChosen: Story = { args: { initial: PEOPLE } };
export const Groups: Story = { args: { grouped: true, initial: ["Ana"] } };
export const Disabled: Story = { args: { disabled: true, initial: ["Ana", "Ben"] } };

export const LongContent: Story = {
  decorators: [
    (Story) => (
      <div className="w-48">
        <Story />
      </div>
    ),
  ],
  args: {
    labels: [
      "A person with a very long name that does not fit the width of the field at all",
      "Another extremely long option label that must wrap or truncate without breaking the layout",
    ],
    initial: ["Another extremely long option label that must wrap or truncate without breaking the layout"],
  },
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example grouped initial={["Ana", "Ben"]} />
      </div>
    </PolymorphProvider>
  ),
};
