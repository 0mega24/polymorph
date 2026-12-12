"use client";

import { useContext } from "react";
import type { ReactElement, ReactNode } from "react";

import { arrowLeftGlyph } from "./builtin/arrow-left.tsx";
import { arrowRightGlyph } from "./builtin/arrow-right.tsx";
import { calendarGlyph } from "./builtin/calendar.tsx";
import { checkGlyph } from "./builtin/check.tsx";
import { chevronDownGlyph } from "./builtin/chevron-down.tsx";
import { chevronLeftGlyph } from "./builtin/chevron-left.tsx";
import { chevronRightGlyph } from "./builtin/chevron-right.tsx";
import { chevronUpGlyph } from "./builtin/chevron-up.tsx";
import { circleGlyph } from "./builtin/circle.tsx";
import { closeGlyph } from "./builtin/close.tsx";
import { copyGlyph } from "./builtin/copy.tsx";
import { errorGlyph } from "./builtin/error.tsx";
import { externalLinkGlyph } from "./builtin/external-link.tsx";
import { eyeOffGlyph } from "./builtin/eye-off.tsx";
import { eyeGlyph } from "./builtin/eye.tsx";
import { gripVerticalGlyph } from "./builtin/grip-vertical.tsx";
import { infoGlyph } from "./builtin/info.tsx";
import { loaderGlyph } from "./builtin/loader.tsx";
import { menuGlyph } from "./builtin/menu.tsx";
import { minusGlyph } from "./builtin/minus.tsx";
import { moreHorizontalGlyph } from "./builtin/more-horizontal.tsx";
import { moreVerticalGlyph } from "./builtin/more-vertical.tsx";
import { panelLeftGlyph } from "./builtin/panel-left.tsx";
import { plusGlyph } from "./builtin/plus.tsx";
import { searchGlyph } from "./builtin/search.tsx";
import { successGlyph } from "./builtin/success.tsx";
import { warningGlyph } from "./builtin/warning.tsx";
import { IconContext } from "./context.ts";
import { Glyph } from "./glyph.tsx";
import type { IconName, IconSet } from "./names.ts";

// Every built-in glyph: only <Icon name> needs the whole map. Components import `builtin/<name>.tsx` directly.
const BUILTIN: Record<IconName, ReactNode> = {
  check: checkGlyph,
  "chevron-down": chevronDownGlyph,
  "chevron-up": chevronUpGlyph,
  "chevron-left": chevronLeftGlyph,
  "chevron-right": chevronRightGlyph,
  close: closeGlyph,
  minus: minusGlyph,
  plus: plusGlyph,
  circle: circleGlyph,
  search: searchGlyph,
  "more-horizontal": moreHorizontalGlyph,
  "more-vertical": moreVerticalGlyph,
  loader: loaderGlyph,
  "grip-vertical": gripVerticalGlyph,
  "panel-left": panelLeftGlyph,
  "arrow-left": arrowLeftGlyph,
  "arrow-right": arrowRightGlyph,
  copy: copyGlyph,
  "external-link": externalLinkGlyph,
  calendar: calendarGlyph,
  info: infoGlyph,
  warning: warningGlyph,
  error: errorGlyph,
  success: successGlyph,
  menu: menuGlyph,
  eye: eyeGlyph,
  "eye-off": eyeOffGlyph,
};

export function IconProvider({ icons, children }: { icons: IconSet; children: ReactNode }): ReactElement {
  return <IconContext value={icons}>{children}</IconContext>;
}

/** A decorative icon sized to the surrounding text (1em). Give it a label in the parent if it carries meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }): ReactElement {
  return (
    // Not ContextGlyph: one module less keeps this entry in its budget. Outside a provider, Glyph uses `setIcons`.
    <Glyph name={name} className={className} icons={useContext(IconContext)}>
      {BUILTIN[name]}
    </Glyph>
  );
}
