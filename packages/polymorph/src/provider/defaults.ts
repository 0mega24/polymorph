import { createContext, useContext } from "react";

import { mergeDefaults, NO_DEFAULTS } from "./component-defaults.ts";
import type { ComponentDefaults } from "./component-defaults.ts";

export type { ComponentDefaults } from "./component-defaults.ts";
export { NO_DEFAULTS } from "./component-defaults.ts";

export const DefaultsContext = createContext<ComponentDefaults>(NO_DEFAULTS);

/** Merges the provider's defaults for `name` under the props a component received. */
export function useDefaults<Props extends { className?: string | undefined }>(name: string, props: Props): Props {
  return mergeDefaults(useContext(DefaultsContext)[name], props);
}
