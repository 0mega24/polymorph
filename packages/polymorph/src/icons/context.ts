import { createContext } from "react";

import type { IconSet } from "./names.ts";

// Undefined outside an icon provider: then the app-wide set from `setIcons` applies.
export const IconContext = createContext<IconSet | undefined>(undefined);
