// App-wide component defaults without React context, so display components can render in server components.
// No React import here: the react-server build has no createContext.
import { cn } from "../lib/cn.ts";

/**
 * App-wide default props per component, e.g. `{ Button: { size: "lg" } }`. `className` is merged, not replaced.
 * Values are not type-checked per component; they are spread under the props each instance receives.
 */
export type ComponentDefaults = Readonly<Record<string, Readonly<Record<string, unknown>>>>;

export const NO_DEFAULTS: ComponentDefaults = {};

// App config, set once at start-up (or by the root PolymorphProvider), never per request.
let current: ComponentDefaults = NO_DEFAULTS;

/**
 * Sets the defaults for every component. In a Next.js app call it in a module that both the root layout and a
 * client entry import, so server and client components see the same values. The root PolymorphProvider with
 * `components` calls it too.
 */
export function setComponentDefaults(defaults: ComponentDefaults): void {
  current = defaults;
}

/** Merges `defaults` under the props a component received; `className` is joined, the props' class wins. */
export function mergeDefaults<Props extends { className?: string | undefined }>(
  defaults: Readonly<Record<string, unknown>> | undefined,
  props: Props,
): Props {
  if (defaults === undefined) {
    return props;
  }
  const defaultClass = defaults["className"];
  return {
    ...defaults,
    ...props,
    className: cn(typeof defaultClass === "string" ? defaultClass : undefined, props.className),
  };
}

/** The app-wide defaults for `name` under the props: for components without state (server-safe). */
export function getDefaults<Props extends { className?: string | undefined }>(name: string, props: Props): Props {
  return mergeDefaults(current[name], props);
}
