// Installs the packed library into fresh Vite and Next.js apps the way the README says (pnpm, real registry
// for everything else), runs `polymorph init`, type-checks and builds each app, then checks that
// Polymorph's classes and preset colours reach the built CSS. A second Vite app uses the opt-in theme-core.css
// with `@source` lines for its parts only, and must not get the classes of other parts. The apps run at the same
// time, and pnpm links packages from the store the repo install already filled, so a warm run downloads almost
// nothing.
// Run after `pnpm build`: pnpm --filter smoke check
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

type App = {
  readonly name: string;
  /** The templates/ folder, when it is not the name. */
  readonly template?: string;
  readonly dependencies: readonly string[];
  readonly devDependencies: readonly string[];
  readonly scripts: readonly string[];
  readonly cssDir: string;
  /** Where the bundler lists the client modules of a page, and which modules must be in it or must not. */
  readonly clientManifest?: {
    readonly dir: string;
    readonly present: readonly RegExp[];
    readonly absent: readonly RegExp[];
  };
  /** Replaces the theme.css import that `init` wrote with theme-core.css and these `@source` lines (README). */
  readonly scoped?: { readonly cssFile: string; readonly sources: readonly string[] };
};

const VITE: App = {
  name: "vite",
  dependencies: ["react", "react-dom"],
  devDependencies: [
    "vite",
    "@vitejs/plugin-react",
    "tailwindcss",
    "@tailwindcss/vite",
    "typescript",
    "@types/react",
    "@types/react-dom",
  ],
  scripts: ["typecheck", "build"],
  cssDir: "dist/assets",
};

const APPS: readonly App[] = [
  VITE,
  {
    ...VITE,
    name: "vite-scoped",
    template: "vite",
    scoped: {
      cssFile: "src/index.css",
      sources: [
        "../node_modules/@omega24/polymorph/dist/icons",
        "../node_modules/@omega24/polymorph/dist/components/{button,badge}",
      ],
    },
  },
  {
    name: "next",
    dependencies: ["next", "react", "react-dom"],
    devDependencies: ["tailwindcss", "@tailwindcss/postcss", "postcss", "typescript", "@types/react", "@types/node"],
    scripts: ["build"],
    cssDir: ".next/static",
    // Checkbox is a client component; the parts in `absent` render in the server component with no client JS.
    clientManifest: {
      dir: ".next/server/app",
      present: [/components\/checkbox\/checkbox\.js/u],
      absent: [
        /components\/card\/card\.js/u,
        /components\/badge\/badge\.js/u,
        /components\/button\/button\.js/u,
        /components\/breadcrumb\/breadcrumb\.js/u,
        /components\/spinner\/spinner\.js/u,
        /components\/native-select\/native-select\.js/u,
        /components\/site-header\/site-header\.js/u,
        /components\/separator\/separator\.js/u,
        /components\/aspect-ratio\/aspect-ratio\.js/u,
        /components\/label\/label\.js/u,
        /components\/progress\/progress\.js/u,
        /components\/field\/field\.js/u,
        /components\/pane\/pane\.js/u,
        /components\/heatmap-calendar\/heatmap-calendar\.js/u,
        /components\/status-bar\/status-bar\.js/u,
      ],
    },
  },
];

// A preset with a custom font and an icon library, so `init` has packages to install.
const PRESET = "a64YZewDbzTCy";
// What the built CSS must contain: a component class, a touch-screen rule, the preset's colours (Next.js
// rewrites oklch() to hex/lab for its browser targets, so only the variable name is checked) and its font.
const EXPECTED_CSS = [/\.bg-primary\b/u, /pointer:\s*coarse/u, /--primary:/u, /Inter Variable/u];
// A class of the calendar, which no app renders: in the CSS only when Tailwind scans the whole package.
const UNUSED_PART_CSS = /\.data-today\\:font-semibold/u;

// Output is kept per app and printed when the app is done, so the two parallel logs do not mix.
async function sh(cwd: string, command: string, args: readonly string[]): Promise<string> {
  const line = `$ (${path.basename(cwd)}) ${command} ${args.join(" ")}\n`;
  const child = spawn(command, args, { cwd, env: { ...process.env, CI: "1" } });
  const chunks: string[] = [line];
  const keep = (chunk: Buffer): void => {
    chunks.push(chunk.toString());
  };
  child.stdout.on("data", keep);
  child.stderr.on("data", keep);
  const closed: unknown[] = await once(child, "close");
  if (closed[0] !== 0) {
    throw new Error(`${chunks.join("")}${command} ${args.join(" ")} failed in ${cwd}`);
  }
  return chunks.join("");
}

function filesIn(dir: string, keep: (file: string) => boolean): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => keep(file))
    .map((file) => path.join(dir, file));
}

function clientManifestProblems(app: App, dir: string): string[] {
  if (app.clientManifest === undefined) {
    return [];
  }
  const { present, absent } = app.clientManifest;
  const manifest = filesIn(path.join(dir, app.clientManifest.dir), (file) => file.includes("client-reference-manifest"))
    .map((file) => fs.readFileSync(file, "utf8"))
    .join("\n");
  return [
    ...present
      .filter((pattern) => !pattern.test(manifest))
      .map((pattern) => `${app.name}: client manifest lacks ${pattern.source}`),
    ...absent
      .filter((pattern) => pattern.test(manifest))
      .map((pattern) => `${app.name}: client manifest has ${pattern.source}`),
  ];
}

function scopeProblems(app: App, css: string): string[] {
  const scansAll = UNUSED_PART_CSS.test(css);
  if (app.scoped === undefined) {
    return scansAll ? [] : [`${app.name}: built CSS is missing ${UNUSED_PART_CSS.source} (theme.css scans every part)`];
  }
  return scansAll ? [`${app.name}: built CSS has ${UNUSED_PART_CSS.source}, a part it does not scan`] : [];
}

async function checkApp(app: App, work: string, tarball: string): Promise<string[]> {
  const dir = path.join(work, app.name);
  fs.cpSync(path.join(import.meta.dirname, "templates", app.template ?? app.name), dir, { recursive: true });
  const logs = [
    await sh(dir, "pnpm", ["add", "--prefer-offline", ...app.dependencies, tarball]),
    await sh(dir, "pnpm", ["add", "--prefer-offline", "--save-dev", ...app.devDependencies]),
    await sh(dir, "pnpm", ["exec", "polymorph", "init", "--preset", PRESET]),
  ];
  if (app.scoped !== undefined) {
    const file = path.join(dir, app.scoped.cssFile);
    const lines = [
      '@import "@omega24/polymorph/theme-core.css";',
      ...app.scoped.sources.map((source) => `@source "${source}";`),
    ];
    fs.writeFileSync(
      file,
      fs.readFileSync(file, "utf8").replace('@import "@omega24/polymorph/theme.css";', lines.join("\n")),
    );
  }
  for (const script of app.scripts) {
    // oxlint-disable-next-line eslint/no-await-in-loop -- one app runs its scripts in order, as a user would
    logs.push(await sh(dir, "pnpm", ["run", script]));
  }
  console.log(logs.join(""));
  const css = filesIn(path.join(dir, app.cssDir), (file) => file.endsWith(".css"))
    .map((file) => fs.readFileSync(file, "utf8"))
    .join("\n");
  return [
    ...EXPECTED_CSS.filter((pattern) => !pattern.test(css)).map(
      (pattern) => `${app.name}: built CSS is missing ${pattern.source}`,
    ),
    ...clientManifestProblems(app, dir),
    ...scopeProblems(app, css),
  ];
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), "polymorph-smoke-"));
const packageDir = path.join(import.meta.dirname, "../../packages/polymorph");
console.log(await sh(packageDir, "pnpm", ["pack", "--pack-destination", work]));
const tarball = fs.readdirSync(work).find((file) => file.endsWith(".tgz"));
if (tarball === undefined) {
  throw new Error("pnpm pack produced no tarball");
}
const tarballPath = path.join(work, tarball);
const perApp: string[][] = [];
await Promise.all(
  APPS.map(async (app) => {
    perApp.push(await checkApp(app, work, tarballPath));
  }),
);
const failures = perApp.flat();
for (const failure of failures) {
  console.error(failure);
}
console.log(failures.length === 0 ? `Smoke test passed (${work})` : `Smoke test failed (${work})`);
if (failures.length > 0) {
  process.exitCode = 1;
}
