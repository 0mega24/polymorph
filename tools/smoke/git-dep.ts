// Installs the package as a pnpm git dependency at the HEAD commit of this repository (the way
// an app pins it), then checks that pnpm built `dist/` through the `prepare` script and that the
// built entries load. It tests the committed tree only: commit first.
// Run: pnpm --filter smoke check (or node tools/smoke/git-dep.ts)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const repo = path.join(import.meta.dirname, "../..");
const sha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: repo, encoding: "utf8" }).trim();
const spec = `git+file://${repo}#${sha}&path:/packages/polymorph`;

const app = fs.mkdtempSync(path.join(os.tmpdir(), "polymorph-git-dep-"));
fs.writeFileSync(path.join(app, "package.json"), JSON.stringify({ name: "git-dep", private: true, type: "module" }));
// pnpm builds a git dependency only when the consumer allows it (pnpm 10 key; pnpm 11+: allowBuilds).
fs.writeFileSync(path.join(app, "pnpm-workspace.yaml"), 'onlyBuiltDependencies:\n  - "@omega24/polymorph"\n');
execFileSync("pnpm", ["add", "--prefer-offline", "react", "react-dom", spec], {
  cwd: app,
  env: { ...process.env, CI: "1" },
  stdio: "inherit",
});

const pkg = path.join(app, "node_modules/@omega24/polymorph");
const required = [
  "dist/index.js",
  "dist/index.d.ts",
  "dist/preset/index.js",
  "styles/theme.css",
  "styles/theme-core.css",
];
const missing = required.filter((file) => !fs.existsSync(path.join(pkg, file)));
if (missing.length > 0) {
  throw new Error(`git dependency install lacks ${missing.join(", ")} (${app})`);
}
const preset: unknown = await import(path.join(pkg, "dist/preset/index.js"));
if (typeof preset !== "object" || preset === null || !("decode" in preset)) {
  throw new Error(`dist/preset/index.js does not export decode (${app})`);
}
console.log(`Git dependency test passed (${app})`);
