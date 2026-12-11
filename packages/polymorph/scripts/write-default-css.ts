// Regenerates styles/default-preset.css from DEFAULT_CONFIG. Run: pnpm gen:css
import { writeFileSync } from "node:fs";

import { DEFAULT_CONFIG, toCss } from "../src/preset/index.ts";

writeFileSync(new URL("../styles/default-preset.css", import.meta.url), toCss(DEFAULT_CONFIG));
