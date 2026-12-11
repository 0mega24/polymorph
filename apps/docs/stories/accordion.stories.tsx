import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  args: { type: "single", collapsible: true },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const faq = [
  {
    question: "Is it accessible?",
    answer: "Yes. It follows the WAI-ARIA accordion pattern, with arrow keys, Home and End.",
  },
  { question: "Is it styled?", answer: "Yes. It reads the theme's colours, radius and type from the preset." },
  { question: "Is it animated?", answer: "The chevron turns when a section opens." },
];

function Items() {
  return faq.map(({ question, answer }) => (
    <AccordionItem key={question} value={question}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionContent>{answer}</AccordionContent>
    </AccordionItem>
  ));
}

export const Default: Story = {
  render: (args) => (
    <Accordion {...args} className="max-w-2xl">
      <Items />
    </Accordion>
  ),
};

export const OpenByDefault: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue={faq[0]?.question} className="max-w-2xl">
      <Items />
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" defaultValue={faq.map(({ question }) => question)} className="max-w-2xl">
      <Items />
    </Accordion>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="long" className="max-w-2xl">
      <AccordionItem value="long">
        <AccordionTrigger>
          A very long question that wraps onto several lines on a phone, so the chevron must stay at the end of the
          first line?
        </AccordionTrigger>
        <AccordionContent>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. A_long_unbroken_token_that_must_wrap_rather_than_overflow_the_accordion_panel_on_small_screens.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionTrigger>Disabled section</AccordionTrigger>
        <AccordionContent>Hidden.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Accordion type="single" collapsible defaultValue="a" className="max-w-2xl">
          <AccordionItem value="a">
            <AccordionTrigger>هل يمكن الوصول إليه؟</AccordionTrigger>
            <AccordionContent>نعم، يتبع نمط WAI-ARIA.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>هل هو منسق؟</AccordionTrigger>
            <AccordionContent>نعم، يقرأ ألوان السمة.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </PolymorphProvider>
  ),
};
