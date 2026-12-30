import { ItemContent, ItemDescription, ItemTitle } from "@omega24/polymorph";
import { OrderedList, OrderedListItem } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const meta = {
  title: "Components/OrderedList",
  component: OrderedList,
  args: { "aria-label": "Release steps", message: "" },
} satisfies Meta<typeof OrderedList>;

export default meta;
type Story = StoryObj<typeof meta>;

type Step = { title: string; description?: string };
type Text = { up: string; down: string; moved: (title: string, place: number, count: number) => string };

const english: Text = {
  up: "Move up:",
  down: "Move down:",
  moved: (title, place, count) => `${title} is now step ${place} of ${count}`,
};

// The app keeps the order and writes the message for screen readers.
function Steps({ initial, label, text = english }: { initial: Step[]; label: string; text?: Text }): ReactElement {
  const [steps, setSteps] = useState(initial);
  const [message, setMessage] = useState("");
  const moveTo = (from: number, to: number): void => {
    const next = [...steps];
    const [step] = next.splice(from, 1);
    if (step) {
      next.splice(to, 0, step);
      setSteps(next);
      setMessage(text.moved(step.title, to + 1, next.length));
    }
  };
  return (
    <OrderedList aria-label={label} message={message}>
      {steps.map((step, index) => (
        <OrderedListItem
          key={step.title}
          labels={{ up: `${text.up} ${step.title}`, down: `${text.down} ${step.title}` }}
          onMoveUp={
            index > 0
              ? () => {
                  moveTo(index, index - 1);
                }
              : undefined
          }
          onMoveDown={
            index < steps.length - 1
              ? () => {
                  moveTo(index, index + 1);
                }
              : undefined
          }
        >
          <ItemContent>
            <ItemTitle>{step.title}</ItemTitle>
            {step.description === undefined ? null : <ItemDescription>{step.description}</ItemDescription>}
          </ItemContent>
        </OrderedListItem>
      ))}
    </OrderedList>
  );
}

export const Default: Story = {
  render: (args) => (
    <Steps label={args["aria-label"] ?? ""} initial={[{ title: "Build" }, { title: "Test" }, { title: "Deploy" }]} />
  ),
};

export const WithDescriptions: Story = {
  render: (args) => (
    <Steps
      label={args["aria-label"] ?? ""}
      initial={[
        { title: "Build", description: "Compile the site and the assets." },
        { title: "Test", description: "Run the unit and browser tests." },
        { title: "Deploy", description: "Copy the build to the server." },
      ]}
    />
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Steps
      label={args["aria-label"] ?? ""}
      initial={[
        {
          title: "Send the quarterly report to every member of the board before the meeting starts",
          description:
            "A_very_long_unbroken_file_name_for_the_quarterly_board_report_version_twelve_final.pdf and a description that wraps over more than two lines on a phone screen.",
        },
        { title: "Short" },
      ]}
    />
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Steps
        label="خطوات الإصدار"
        initial={[{ title: "بناء" }, { title: "اختبار" }, { title: "نشر" }]}
        text={{ up: "نقل لأعلى:", down: "نقل لأسفل:", moved: (title, place) => `${title} الآن في الموضع ${place}` }}
      />
    </div>
  ),
};
