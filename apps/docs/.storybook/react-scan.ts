// Render highlights in `make run` (Storybook dev) only; main.ts loads this file first, and never in a build,
// so storybook-static and the e2e runs do not contain react-scan.
import { scan } from "react-scan";

scan({ enabled: true });
