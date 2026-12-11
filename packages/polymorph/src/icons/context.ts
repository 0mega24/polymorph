import { createContext } from "react";

import { NO_ICONS } from "./names.ts";
import type { IconSet } from "./names.ts";

export const IconContext = createContext<IconSet>(NO_ICONS);
