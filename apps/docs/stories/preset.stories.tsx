import { Button } from "@omega24/polymorph";
import { applyPreset, DEFAULT_CONFIG, decode, encode, palette } from "@omega24/polymorph/preset";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useLayoutEffect, useRef } from "react";

import { presetCode } from "../.storybook/preset-code.ts";

const DEFAULT_CODE = encode(DEFAULT_CONFIG);

function PresetPreview({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cfg = decode(code);
  useLayoutEffect(() => {
    if (ref.current && cfg) {
      applyPreset(code, ref.current);
    }
  }, [code, cfg]);
  if (!cfg) {
    return <p>Not a valid preset code: {code}</p>;
  }

  return (
    <div ref={ref} className="grid gap-6 bg-background p-4 text-foreground">
      <p className="font-mono text-sm">{code}</p>
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-2">
        {Object.keys(palette(cfg, "light")).map((name) => (
          <div key={name} className="rounded-md border border-border p-2 text-xs">
            <div className="mb-2 h-10 rounded-sm border border-border" style={{ background: `var(--${name})` }} />
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: "Theme/Preset",
  component: PresetPreview,
  args: { code: DEFAULT_CODE },
} satisfies Meta<typeof PresetPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

// Follows the toolbar (preset, type, shape, palette); the named stories below keep their own codes.
export const Default: Story = {
  render: (_, { globals }) => <PresetPreview code={presetCode(globals)} />,
};
export const WarmHighContrast: Story = {
  args: { code: encode({ ...DEFAULT_CONFIG, brandHue: 30, brandChroma: 0.2, neutralHue: 40, contrast: "high" }) },
};
export const NeutralBrand: Story = { args: { code: encode({ ...DEFAULT_CONFIG, brandChroma: 0, neutralChroma: 0 }) } };
export const Dark: Story = {
  args: { code: encode({ ...DEFAULT_CONFIG, brandHue: 150, brandChroma: 0.2 }) },
  globals: { theme: "dark" },
};
