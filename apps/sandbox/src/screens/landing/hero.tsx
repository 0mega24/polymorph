import { AspectRatio, Badge, Button, Center, Cluster, Cover, CoverCenter, Frame, Kbd, Stack } from "@omega24/polymorph";
import type { ReactElement } from "react";

function Visual(): ReactElement {
  return (
    <Frame ratio="16/9" className="rounded-xl border bg-muted">
      <div className="bg-[radial-gradient(circle_at_30%_20%,var(--primary),transparent_55%),radial-gradient(circle_at_80%_70%,var(--chart-2),transparent_50%)]" />
    </Frame>
  );
}

function HeroText(): ReactElement {
  return (
    <Stack gap="md">
      <Badge variant="outline" className="self-start">
        Release 2.4
      </Badge>
      <h1 className="text-4xl text-balance large:text-5xl wide:text-6xl">Plan, ship and review — on any screen.</h1>
      <p className="max-w-[60ch] text-lg text-muted-foreground">
        Atlas puts your roadmap in your pocket and your whole release on a 4K monitor. Same app, designed for both.
      </p>
      <Cluster gap="sm" align="center">
        <Button size="lg">Start free</Button>
        <Button size="lg" variant="outline">
          Book a demo
        </Button>
        <span className="text-sm text-muted-foreground">
          or press <Kbd>⌘ K</Kbd>
        </span>
      </Cluster>
    </Stack>
  );
}

export function Hero(): ReactElement {
  return (
    <Cover className="min-h-[70svh]">
      <CoverCenter>
        <Center measure="content" gutters>
          <div className="grid items-center gap-10 large:grid-cols-2">
            <HeroText />
            <AspectRatio ratio={16 / 9}>
              <Visual />
            </AspectRatio>
          </div>
        </Center>
      </CoverCenter>
    </Cover>
  );
}
