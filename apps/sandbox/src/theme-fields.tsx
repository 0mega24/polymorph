import { Field, FieldGroup, FieldLabel, Label, NativeSelect, NativeSelectOption, Slider } from "@omega24/polymorph";
import {
  BRAND_CHROMA_RANGE,
  DENSITIES,
  encode,
  FONT_SCALES,
  HUE_RANGE,
  RADII,
  SHAPES,
} from "@omega24/polymorph/preset";
import type { PresetConfig } from "@omega24/polymorph/preset";
import { useId } from "react";
import type { ReactElement } from "react";

import { ThemeCodeField } from "./theme-code-field.tsx";
import { setTheme, themeConfig, useThemeCode } from "./theme.ts";

const HUES = Array.from({ length: HUE_RANGE.count }, (_, index) => index * HUE_RANGE.step);
const CHROMAS = Array.from({ length: BRAND_CHROMA_RANGE.count }, (_, index) => index * BRAND_CHROMA_RANGE.step);

type ScaleProps<Value extends number> = {
  readonly label: string;
  readonly values: readonly Value[];
  readonly value: Value;
  readonly unit: (value: Value) => string;
  readonly onChange: (value: Value) => void;
};

/** A slider over a list of allowed values. */
function Scale<Value extends number>({ label, values, value, unit, onChange }: ScaleProps<Value>): ReactElement {
  const id = useId();
  const index = values.findIndex((option) => Math.abs(option - value) < 0.0001);
  return (
    <Field>
      <Label id={id}>
        {label}: {unit(value)}
      </Label>
      <Slider
        value={[Math.max(index, 0)]}
        max={values.length - 1}
        aria-labelledby={id}
        onValueChange={([next = 0]) => {
          onChange(values[next] ?? value);
        }}
      />
    </Field>
  );
}

type PartProps = { readonly config: PresetConfig; readonly change: (part: Partial<PresetConfig>) => void };

function ScaleFields({ config, change }: PartProps): ReactElement {
  return (
    <>
      <Scale
        label="Brand hue"
        values={HUES}
        value={config.brandHue}
        unit={(value) => `${value}°`}
        onChange={(brandHue) => {
          change({ brandHue });
        }}
      />
      <Scale
        label="Brand strength"
        values={CHROMAS}
        value={config.brandChroma}
        unit={(value) => value.toFixed(2)}
        onChange={(brandChroma) => {
          change({ brandChroma });
        }}
      />
      <Scale
        label="Corners"
        values={RADII}
        value={config.radius}
        unit={(value) => `${value * 16} px`}
        onChange={(radius) => {
          change({ radius });
        }}
      />
      <Scale
        label="Text size"
        values={FONT_SCALES}
        value={config.fontScale}
        unit={(value) => `${Math.round(value * 100)}%`}
        onChange={(fontScale) => {
          change({ fontScale });
        }}
      />
    </>
  );
}

type ChoiceProps<Value extends string> = {
  readonly label: string;
  readonly values: readonly Value[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
};

function Choice<Value extends string>({ label, values, value, onChange }: ChoiceProps<Value>): ReactElement {
  const id = useId();
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <NativeSelect
        id={id}
        value={value}
        onChange={(event) => {
          onChange(values.find((option) => option === event.target.value) ?? value);
        }}
      >
        {values.map((option) => (
          <NativeSelectOption key={option} value={option}>
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  );
}

/** Live theme controls. Each change makes a new code and applies it to the whole page. */
export function ThemeFields(): ReactElement {
  const code = useThemeCode();
  const config = themeConfig(code);
  const change = (part: Partial<PresetConfig>): void => {
    setTheme(encode({ ...config, ...part }));
  };
  return (
    <FieldGroup>
      <ThemeCodeField code={code} />
      <ScaleFields config={config} change={change} />
      <Choice
        label="Density"
        values={DENSITIES}
        value={config.density}
        onChange={(density) => {
          change({ density });
        }}
      />
      <Choice
        label="Shape"
        values={SHAPES}
        value={config.shape}
        onChange={(shape) => {
          change({ shape });
        }}
      />
    </FieldGroup>
  );
}
