import { Card, CardContent, CardDescription, CardHeader, CardTitle, Center, Grid, Icon } from "@omega24/polymorph";
import type { IconName } from "@omega24/polymorph";
import type { ReactElement } from "react";

const FEATURES: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "Plans that adapt", text: "Timelines on desktop, a focused today-list on your phone." },
  { icon: "search", title: "Find anything", text: "Search across tasks, docs and messages with one shortcut." },
  { icon: "success", title: "Reviews in context", text: "Approve work from a notification without opening a laptop." },
  {
    icon: "info",
    title: "Accessible by default",
    text: "WCAG AA contrast in every theme, real tap targets, full keyboard support.",
  },
  {
    icon: "panel-left",
    title: "Room to think",
    text: "Three panes at 1440p and 4K instead of a phone layout in a big window.",
  },
  {
    icon: "copy",
    title: "Your brand in one code",
    text: "Paste a theme code; colours, radius, fonts and density follow.",
  },
];

export function Features(): ReactElement {
  return (
    <Center measure="content" gutters className="py-16">
      <h2 className="mb-8 text-3xl">Built for both screens</h2>
      <Grid min="sm" gap="md">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <Icon name={feature.icon} className="text-2xl text-primary" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.text}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </Grid>
    </Center>
  );
}
