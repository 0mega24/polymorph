"use client";

import type { ComponentProps, ReactElement } from "react";

import { chevronDownGlyph } from "../../icons/builtin/chevron-down.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { nativeSelectVariants } from "./native-select.styles.ts";

export type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & VariantProps<typeof nativeSelectVariants>;

/** A styled native `<select>`: the platform picker on phones, a dense dropdown with a mouse. */
export function NativeSelect(ownProps: NativeSelectProps): ReactElement {
  const { className, size = "md", ...props } = getDefaults("NativeSelect", ownProps);
  return (
    <div
      data-slot="native-select-wrapper"
      className="group/native-select relative w-fit max-w-full has-[select:disabled]:opacity-50"
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={nativeSelectVariants({ size, className })}
        {...props}
      />
      <span
        data-slot="native-select-icon"
        className="pointer-events-none absolute end-3 top-1/2 flex -translate-y-1/2 text-muted-foreground"
      >
        <Glyph name="chevron-down" className="size-4">
          {chevronDownGlyph}
        </Glyph>
      </span>
    </div>
  );
}

export type NativeSelectOptionProps = ComponentProps<"option">;

export function NativeSelectOption(ownProps: NativeSelectOptionProps): ReactElement {
  const props = getDefaults("NativeSelectOption", ownProps);
  return <option data-slot="native-select-option" {...props} />;
}
