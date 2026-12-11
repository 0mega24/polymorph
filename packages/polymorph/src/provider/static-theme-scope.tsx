import type { CSSProperties, ReactElement } from "react";

import type { ThemeScopeProps } from "./theme-scope.tsx";

export type StaticThemeScopeProps = ThemeScopeProps & {
  /** The preset's CSS, precomputed with `polymorph preset css <code>` for the same `preset` code. */
  css: string;
};

const withProgress = (style: CSSProperties | undefined, progress: number): CSSProperties =>
  Object.assign(structuredClone(style ?? {}), { "--pm-progress": `${progress}%` });

/**
 * ThemeScope without the preset engine: renders CSS precomputed by `polymorph preset css <code>`, so a client
 * bundle does not carry the engine (~9.5 KB gzip). Use ThemeScope when the code is only known at run time.
 */
export function StaticThemeScope({
  preset,
  css,
  progress,
  style,
  children,
  ...props
}: StaticThemeScopeProps): ReactElement {
  return (
    <div data-pm-preset={preset} style={progress === undefined ? style : withProgress(style, progress)} {...props}>
      <style href={`pm-preset-${preset}`} precedence="default">
        {css}
      </style>
      {children}
    </div>
  );
}
