import { Alert, AlertDescription, AlertTitle, Icon, Skeleton, Stack } from "@omega24/polymorph";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";

import { ActivityCard } from "./activity.tsx";
import { StatCards } from "./stats.tsx";
import { IncidentsCard, TeamCard } from "./team.tsx";

function useLoaded(delay: number): boolean {
  const [loaded, setLoaded] = useState(delay === 0);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [delay]);
  return loaded;
}

function Loading(): ReactElement {
  return (
    <Stack gap="md" aria-busy="true" aria-label="Loading dashboard">
      <Skeleton className="h-28" />
      <Skeleton className="h-64" />
    </Stack>
  );
}

export function Dashboard({ loadingDelay }: { loadingDelay: number }): ReactElement {
  const loaded = useLoaded(loadingDelay);
  if (!loaded) {
    return <Loading />;
  }
  return (
    <Stack gap="lg">
      <Alert variant="destructive">
        <Icon name="warning" />
        <AlertTitle>T-137 is blocking the release</AlertTitle>
        <AlertDescription>The export rate limit needs a decision before 3pm today.</AlertDescription>
      </Alert>
      <StatCards />
      <div className="grid gap-6 xlarge:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ActivityCard />
        <Stack gap="lg">
          <TeamCard />
          <IncidentsCard />
        </Stack>
      </div>
    </Stack>
  );
}
