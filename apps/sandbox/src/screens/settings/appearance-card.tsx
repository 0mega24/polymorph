import { Card, CardContent, CardHeader, CardTitle } from "@omega24/polymorph";
import type { ReactElement } from "react";

import { ThemeFields } from "../../theme-fields.tsx";

export function AppearanceCard(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
      </CardHeader>
      <CardContent>
        <ThemeFields />
      </CardContent>
    </Card>
  );
}
