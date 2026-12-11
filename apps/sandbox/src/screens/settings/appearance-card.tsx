import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Slider,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from "@omega24/polymorph";
import { applyPreset, decode } from "@omega24/polymorph/preset";
import { useState } from "react";
import type { ReactElement } from "react";

function PresetField(): ReactElement {
  const [code, setCode] = useState("aOtf7KZr2Cdk");
  const config = decode(code);
  return (
    <Field>
      <FieldLabel htmlFor="preset">Theme code</FieldLabel>
      <div className="flex flex-wrap gap-2">
        <Input
          id="preset"
          value={code}
          onChange={(event) => {
            setCode(event.target.value.trim());
          }}
          className="max-w-48 font-mono"
        />
        <Button
          disabled={config === undefined}
          onClick={() => {
            applyPreset(code);
            toast.success("Theme applied to the whole app");
          }}
        >
          Apply
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">What’s inside?</Button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <pre className="max-h-64 overflow-auto text-xs">
              {config ? JSON.stringify(config, null, 2) : "Not a valid code"}
            </pre>
          </PopoverContent>
        </Popover>
      </div>
      <FieldDescription>
        One short code holds colours, radius, density, fonts and icons. Try “Shuffle theme” above.
      </FieldDescription>
    </Field>
  );
}

export function AppearanceCard(): ReactElement {
  const [scale, setScale] = useState([100]);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <Label id="density-label">Density</Label>
            <ToggleGroup type="single" defaultValue="auto" variant="outline" aria-labelledby="density-label">
              <ToggleGroupItem value="auto">Auto</ToggleGroupItem>
              <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
              <ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem>
            </ToggleGroup>
          </Field>
          <Field>
            <Label id="scale-label">Text size: {scale[0]}%</Label>
            <Slider value={scale} onValueChange={setScale} min={87} max={125} step={1} aria-labelledby="scale-label" />
          </Field>
          <PresetField />
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
