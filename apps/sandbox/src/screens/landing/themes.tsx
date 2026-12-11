import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Center,
  Grid,
  Progress,
  ThemeScope,
} from "@omega24/polymorph";
import { DEFAULT_CONFIG, encode } from "@omega24/polymorph/preset";
import type { ReactElement } from "react";

// Three brands from three short codes. Every colour pair is contrast-checked when the code is decoded.
const BRANDS = [
  { name: "Atlas", code: encode(DEFAULT_CONFIG) },
  { name: "Fern", code: encode({ ...DEFAULT_CONFIG, brandHue: 150, brandChroma: 0.18, radius: 1, style: "soft" }) },
  {
    name: "Ember",
    code: encode({ ...DEFAULT_CONFIG, brandHue: 25, brandChroma: 0.2, radius: 0, style: "crisp", surface: "inverted" }),
  },
] as const;

function BrandCard({ brand }: { brand: { name: string; code: string } }): ReactElement {
  return (
    <ThemeScope preset={brand.code} className="rounded-xl bg-background p-4 text-foreground">
      <Card>
        <CardHeader>
          <CardTitle>{brand.name}</CardTitle>
          <CardDescription className="font-mono">{brand.code}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Progress value={68} aria-label={`${brand.name} progress`} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
            <Badge variant="secondary">Badge</Badge>
          </div>
        </CardContent>
      </Card>
    </ThemeScope>
  );
}

export function Themes(): ReactElement {
  return (
    <Center measure="content" gutters className="py-16">
      <h2 className="mb-2 text-3xl">One component set, any brand</h2>
      <p className="mb-8 text-muted-foreground">The same card in three themes, each from a 12-character code.</p>
      <Grid min="sm" gap="md">
        {BRANDS.map((brand) => (
          <BrandCard key={brand.name} brand={brand} />
        ))}
      </Grid>
    </Center>
  );
}
