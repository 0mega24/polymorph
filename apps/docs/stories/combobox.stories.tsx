import { Field, FieldLabel, PolymorphProvider } from "@omega24/polymorph";
import { Combobox, ComboboxContent, ComboboxGroup, ComboboxInput, ComboboxItem } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

const FRAMEWORKS = ["Next.js", "SvelteKit", "Nuxt", "Remix", "Astro"];

type ExampleProps = { filter?: boolean; grouped?: boolean; disabledItem?: boolean; labels?: string[] };

function Example({
  filter = true,
  grouped = false,
  disabledItem = false,
  labels = FRAMEWORKS,
}: ExampleProps): ReactElement {
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const shown = filter ? labels : labels.filter((label) => label.toLowerCase().includes(query.trim().toLowerCase()));
  const items = shown.map((label, index) => (
    <ComboboxItem key={label} value={label} disabled={disabledItem && index === 1}>
      {label}
    </ComboboxItem>
  ));
  return (
    <InStory>
      {(container) => (
        <Field className="max-w-sm">
          <FieldLabel htmlFor="combobox-story">Framework</FieldLabel>
          <Combobox value={value} onValueChange={setValue} filter={filter} onQueryChange={setQuery}>
            <ComboboxInput id="combobox-story" placeholder="Search frameworks..." />
            <ComboboxContent container={container} emptyText="No framework found.">
              {grouped ? (
                <>
                  <ComboboxGroup label="Meta frameworks">{items.slice(0, 3)}</ComboboxGroup>
                  <ComboboxGroup label="Other">{items.slice(3)}</ComboboxGroup>
                </>
              ) : (
                items
              )}
            </ComboboxContent>
          </Combobox>
        </Field>
      )}
    </InStory>
  );
}

const meta = {
  title: "Forms/Combobox",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Groups: Story = { args: { grouped: true } };
export const DisabledItem: Story = { args: { disabledItem: true } };
export const Async: Story = { args: { filter: false } };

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
      "A framework with a very long name that does not fit the width of the field at all",
      "Another extremely long option label that must wrap or truncate without breaking the layout",
    ],
  },
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example grouped />
      </div>
    </PolymorphProvider>
  ),
};
