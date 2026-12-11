/** The selector that scopes a preset's CSS to its ThemeScope: shared by ThemeScope, applyPreset and `polymorph preset css`. */
export const presetSelector = (code: string): string => `[data-pm-preset="${code}"]`;
