import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Center,
  Reel,
  Separator,
  Switcher,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

const QUOTES = [
  ["MK", "Mia K.", "We stopped building a separate mobile view. Atlas just works on the train."],
  ["TO", "Tom O.", "The 4K layout finally uses my monitor. Three panes, no squinting."],
  ["SR", "Sana R.", "Our designers paste one theme code and every screen updates."],
  ["JL", "Jun L.", "Approving releases from my phone feels like a real app, not a shrunken site."],
] as const;

const PLANS = [
  ["Starter", "Free", "Up to 5 people"],
  ["Team", "$8", "Per person, per month"],
  ["Scale", "$15", "SSO, audit log, 4K wallboards"],
] as const;

export function Testimonials(): ReactElement {
  return (
    <Center measure="content" gutters className="py-16">
      <h2 className="mb-8 text-3xl">Teams use it everywhere</h2>
      <Reel itemWidth="md" aria-label="Testimonials">
        {QUOTES.map(([initials, name, quote]) => (
          <figure key={name} className="grid gap-3 rounded-xl border p-5">
            <blockquote className="text-pretty">“{quote}”</blockquote>
            <figcaption className="flex items-center gap-2 text-sm text-muted-foreground">
              <Avatar className="size-8">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              {name}
            </figcaption>
          </figure>
        ))}
      </Reel>
    </Center>
  );
}

export function Pricing(): ReactElement {
  return (
    <Center measure="content" gutters className="py-16">
      <h2 className="mb-8 text-3xl">Pricing</h2>
      <Switcher threshold="expanded" gap="md">
        {PLANS.map(([name, price, note]) => (
          <Card key={name}>
            <CardHeader>
              <CardTitle>{name}</CardTitle>
              <CardDescription>{note}</CardDescription>
            </CardHeader>
            <CardContent className="text-4xl tabular-nums">{price}</CardContent>
            <CardFooter>
              <Button variant={name === "Team" ? "default" : "outline"} className="w-full">
                Choose {name}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </Switcher>
      <Separator className="my-12" />
      <p className="text-center text-sm text-muted-foreground">Atlas is a demo app built with Polymorph.</p>
    </Center>
  );
}
