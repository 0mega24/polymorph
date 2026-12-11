import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const PLANS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
];

const meta = {
  title: "Forms/Radio Group",
  component: RadioGroup,
  args: { defaultValue: "pro", "aria-label": "Plan" },
  render: (args) => (
    <RadioGroup {...args}>
      {PLANS.map((plan) => (
        <Field key={plan.value} orientation="horizontal">
          <RadioGroupItem value={plan.value} id={`radio-${plan.value}`} />
          <FieldLabel htmlFor={`radio-${plan.value}`}>{plan.label}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="">
      {PLANS.map((plan) => (
        <Field key={plan.value} orientation="horizontal" data-invalid>
          <RadioGroupItem value={plan.value} id={`invalid-${plan.value}`} aria-invalid />
          <FieldLabel htmlFor={`invalid-${plan.value}`}>{plan.label}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  ),
};

export const ChoiceCards: Story = {
  render: () => (
    <FieldSet className="max-w-md">
      <FieldLegend variant="label">Compute environment</FieldLegend>
      <RadioGroup defaultValue="kubernetes">
        <FieldLabel htmlFor="card-kubernetes">
          <Field orientation="horizontal">
            <FieldContent>
              <span id="card-kubernetes-title" className="font-medium">
                Kubernetes
              </span>
              <FieldDescription>Run GPU workloads on a K8s cluster, scaling nodes automatically.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="kubernetes" id="card-kubernetes" aria-labelledby="card-kubernetes-title" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="card-vm">
          <Field orientation="horizontal">
            <FieldContent>
              <span id="card-vm-title" className="font-medium">
                Virtual machine
              </span>
              <FieldDescription>Access a single VM with GPUs for long-running, stateful jobs.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="vm" id="card-vm" aria-labelledby="card-vm-title" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
};

export const RTL: Story = {
  args: { dir: "rtl" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
