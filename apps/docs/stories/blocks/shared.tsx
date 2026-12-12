import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@omega24/polymorph";
import type { ReactElement, ReactNode } from "react";

type BlockCardProps = { title: string; description: string; children: ReactNode };

/** The frame of every demo block: one Card with a header. `break-inside-avoid` keeps it whole in the masonry. */
export function BlockCard({ title, description, children }: BlockCardProps): ReactElement {
  return (
    <Card className="mb-4 break-inside-avoid">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">{children}</CardContent>
    </Card>
  );
}
