"use client";

import { Direction } from "radix-ui";
import { useMemo } from "react";
import type { CSSProperties, ReactElement } from "react";
import { Toaster as Sonner } from "sonner";
import type { ToasterProps } from "sonner";

import { useMediaQuery } from "../../hooks/use-media-query.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { toasterVariants } from "./sonner.styles.ts";

export type { ToasterProps } from "sonner";

const EXPANDED = "(min-width: 52.5rem)";

// Clear of the home indicator and, in landscape, the notch.
const OFFSET = { bottom: "calc(1.5rem + env(safe-area-inset-bottom))" };
const MOBILE_OFFSET = {
  bottom: "calc(1rem + env(safe-area-inset-bottom))",
  left: "max(1rem, env(safe-area-inset-left))",
  right: "max(1rem, env(safe-area-inset-right))",
};

// The preset's popover surface. Inline, because sonner's own theme variables are unlayered CSS.
const THEME: CSSProperties & Record<`--${string}`, string> = {
  "--normal-bg": "var(--popover)",
  "--normal-text": "var(--popover-foreground)",
  "--normal-border": "var(--border)",
  "--border-radius": "var(--radius)",
  fontFamily: "var(--font-sans)",
};

/** sonner's Toaster in the preset's colours: bottom-centre on compact screens, bottom-end on expanded ones. */
export function Toaster(ownProps: ToasterProps): ReactElement {
  const { position, dir, style, toastOptions, ...props } = useDefaults("Toaster", ownProps);
  const expanded = useMediaQuery(EXPANDED);
  const direction = Direction.useDirection(dir === "auto" ? undefined : dir);
  const end = direction === "rtl" ? "bottom-left" : "bottom-right";
  const themed = useMemo(() => ({ ...THEME, ...style }), [style]);
  const options = useMemo(() => {
    const styles = toasterVariants();
    const classNames = {
      toast: styles.toast(),
      description: styles.description(),
      actionButton: styles.actionButton(),
      cancelButton: styles.cancelButton(),
      closeButton: styles.closeButton(),
      ...toastOptions?.classNames,
    };
    return { ...toastOptions, classNames };
  }, [toastOptions]);
  return (
    <Sonner
      position={position ?? (expanded ? end : "bottom-center")}
      dir={dir ?? direction}
      offset={OFFSET}
      mobileOffset={MOBILE_OFFSET}
      style={themed}
      toastOptions={options}
      {...props}
    />
  );
}
