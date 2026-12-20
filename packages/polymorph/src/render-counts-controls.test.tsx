// @vitest-environment happy-dom
// Commits per user action for the interactive parts, pinned. A higher count is a regression to look at (an
// unstable context value, state set twice); a lower one is a win: update the pin. A part id is missing from
// the counts when nothing inside it rendered.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { renderCounter } from "../test/render-count.tsx";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/accordion/accordion.tsx";
import { RadioGroup, RadioGroupItem } from "./components/radio-group/radio-group.tsx";
import { Slider } from "./components/slider/slider.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/tabs/tabs.tsx";
import { ToggleGroup, ToggleGroupItem } from "./components/toggle-group/toggle-group.tsx";

afterEach(cleanup);

const counter = renderCounter();
const { Counted } = counter;
const countsAfter = counter.after;

const button = (name: string): HTMLElement => screen.getByRole("button", { name });
const tab = (name: string): HTMLElement => screen.getByRole("tab", { name });
const radio = (name: string): HTMLElement => screen.getByRole("radio", { name });

test("tabs: a switch renders the tabs and the new panel only", async () => {
  render(
    <Counted id="tabs">
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">
          <Counted id="panel-a">first</Counted>
        </TabsContent>
        <TabsContent value="b">
          <Counted id="panel-b">second</Counted>
        </TabsContent>
      </Tabs>
    </Counted>,
  );

  await expect(countsAfter(() => fireEvent.mouseDown(tab("B"), { button: 0 }))).resolves.toStrictEqual({
    tabs: 2,
    "panel-b": 1,
  });
  // Pressing the active tab again: one commit in the tabs, no panel renders.
  await expect(countsAfter(() => fireEvent.mouseDown(tab("B"), { button: 0 }))).resolves.toStrictEqual({ tabs: 1 });
});

test("accordion: opening an item renders the accordion and that item's content only", async () => {
  render(
    <Counted id="accordion">
      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>
            <Counted id="content-a">a</Counted>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>
            <Counted id="content-b">b</Counted>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Counted>,
  );

  await expect(countsAfter(() => fireEvent.click(button("First")))).resolves.toStrictEqual({
    accordion: 3,
    "content-a": 1,
  });
  await expect(countsAfter(() => fireEvent.click(button("Second")))).resolves.toStrictEqual({
    accordion: 3,
    "content-b": 1,
  });
});

test("toggle group: a press is one commit", async () => {
  render(
    <Counted id="group">
      <ToggleGroup type="single" aria-label="Align">
        <ToggleGroupItem value="start">Start</ToggleGroupItem>
        <ToggleGroupItem value="end">End</ToggleGroupItem>
      </ToggleGroup>
    </Counted>,
  );

  await expect(countsAfter(() => fireEvent.click(radio("Start")))).resolves.toStrictEqual({ group: 1 });
  await expect(countsAfter(() => fireEvent.click(radio("End")))).resolves.toStrictEqual({ group: 1 });
});

test("radio group: a selection", async () => {
  render(
    <Counted id="group">
      <RadioGroup aria-label="Plan" defaultValue="free">
        <RadioGroupItem value="free" aria-label="Free" />
        <RadioGroupItem value="pro" aria-label="Pro" />
      </RadioGroup>
    </Counted>,
  );

  // Radix 1.9 saves one render.
  await expect(countsAfter(() => fireEvent.click(radio("Pro")))).resolves.toStrictEqual({ group: 3 });
});

test("slider: a key step is one commit", async () => {
  render(
    <Counted id="slider">
      <Slider aria-label="Volume" defaultValue={[50]} />
    </Counted>,
  );

  await expect(
    countsAfter(() => fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" })),
  ).resolves.toStrictEqual({ slider: 1 });
});
