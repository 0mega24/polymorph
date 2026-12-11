import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, test } from "vitest";

import { encode } from "../preset/codec.ts";
import { DEFAULT_CONFIG } from "../preset/fields.ts";
import { CliError } from "./env.ts";
import type { Env } from "./env.ts";
import { run } from "./run.ts";

type Project = {
  env: Env;
  logs: string[];
  installs: string[][];
  read: (file: string) => string;
  write: (file: string, text: string) => void;
};

function project(files: Record<string, string>): Project {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "polymorph-cli-"));
  const write = (file: string, text: string): void => {
    fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
    fs.writeFileSync(path.join(cwd, file), text);
  };
  for (const [file, text] of Object.entries(files)) {
    write(file, text);
  }
  const logs: string[] = [];
  const installs: string[][] = [];
  const env: Env = {
    cwd,
    log: (message) => {
      logs.push(message);
    },
    install: (pm, packages) => {
      installs.push([pm, ...packages]);
    },
  };
  return { env, logs, installs, read: (file) => fs.readFileSync(path.join(cwd, file), "utf8"), write };
}

const lastLog = (p: Project): string => String(p.logs.at(-1));

const viteApp = (): Project =>
  project({
    "package.json": JSON.stringify(
      { name: "app", dependencies: { react: "^19.0.0" }, devDependencies: { tailwindcss: "^4.3.0" } },
      null,
      2,
    ),
    "pnpm-lock.yaml": "",
    "src/index.css": '@import "tailwindcss";\n\nbody { margin: 0; }\n',
  });

const inter = encode({ ...DEFAULT_CONFIG, fontSans: "inter", iconLibrary: "lucide" });
const geist = encode({ ...DEFAULT_CONFIG, fontSans: "geist", iconLibrary: "lucide" });

describe("init", () => {
  test("adds imports after the Tailwind import, writes polymorph.css and installs the package", () => {
    const p = viteApp();
    run(["init"], p.env);

    expect(p.read("src/index.css")).toBe(
      '@import "tailwindcss";\n@import "@omega24/polymorph/theme.css";\n@import "./polymorph.css";\n\nbody { margin: 0; }\n',
    );
    expect(p.read("src/polymorph.css")).toContain(`Polymorph preset ${encode(DEFAULT_CONFIG)}`);
    expect(JSON.parse(p.read("package.json"))).toMatchObject({
      polymorph: { preset: encode(DEFAULT_CONFIG), css: "src/polymorph.css" },
    });
    expect(p.installs).toStrictEqual([["pnpm", "@omega24/polymorph"]]);
  });

  test("running it twice doesn't duplicate imports", () => {
    const p = viteApp();
    run(["init"], p.env);
    run(["init"], p.env);

    expect(p.read("src/index.css").match(/polymorph\/theme\.css/gu)).toHaveLength(1);
  });

  test("explains what to do when Tailwind or the main CSS file is missing", () => {
    const noTailwind = project({ "package.json": "{}" });

    expect(() => {
      run(["init"], noTailwind.env);
    }).toThrow(/Tailwind CSS 4.3\+ isn't installed/u);

    const noCss = project({ "package.json": JSON.stringify({ devDependencies: { tailwindcss: "4.3.0" } }) });

    expect(() => {
      run(["init"], noCss.env);
    }).toThrow(/--css <file>/u);
  });
});

describe("apply", () => {
  test("writes font imports before the preset and installs what the preset needs", () => {
    const p = viteApp();
    run(["apply", inter], p.env);
    const css = p.read("src/polymorph.css");

    expect(css).toMatch(/^@import "@fontsource-variable\/inter";\n\n\/\* Polymorph preset/u);
    expect(p.installs).toStrictEqual([["pnpm", "@fontsource-variable/inter", "lucide-react"]]);
    expect(JSON.parse(p.read("package.json"))).toMatchObject({ polymorph: { preset: inter } });
  });

  test("reports packages the new preset no longer needs, without removing them", () => {
    const p = viteApp();
    run(["apply", inter], p.env);
    // What the real install would have done:
    const installed = { react: "^19.0.0", "@fontsource-variable/inter": "^5.3.0", "lucide-react": "^1.0.0" };
    p.write(
      "package.json",
      JSON.stringify({
        dependencies: installed,
        devDependencies: { tailwindcss: "^4.3.0" },
        polymorph: { preset: inter, css: "src/polymorph.css" },
      }),
    );

    run(["apply", geist], p.env);

    expect(p.installs.at(-1)).toStrictEqual(["pnpm", "@fontsource-variable/geist"]);
    expect(lastLog(p)).toContain("No longer needed by the preset");
    expect(lastLog(p)).toContain("@fontsource-variable/inter");
    expect(JSON.parse(p.read("package.json"))).toMatchObject({ dependencies: installed });
  });

  test("--no-install prints the install command instead", () => {
    const p = viteApp();
    run(["apply", inter, "--no-install"], p.env);

    expect(p.installs).toStrictEqual([]);
    expect(p.logs).toContain("Install these yourself: pnpm add @fontsource-variable/inter lucide-react");
  });

  test("keeps the package.json indentation", () => {
    const p = project({ "package.json": '{\n\t"name": "tabs"\n}\n' });
    run(["apply", encode(DEFAULT_CONFIG)], p.env);

    expect(p.read("package.json")).toMatch(/^\{\n\t"name": "tabs",\n\t"polymorph"/u);
  });

  test("rejects invalid codes", () => {
    const p = viteApp();

    expect(() => {
      run(["apply", "nope"], p.env);
    }).toThrow(CliError);
  });
});

describe("preset", () => {
  test("decode, encode and random", () => {
    const p = viteApp();
    run(["preset", "encode", '{"brandHue": 30}'], p.env);
    run(["preset", "decode", lastLog(p)], p.env);

    expect(JSON.parse(lastLog(p))).toStrictEqual({ ...DEFAULT_CONFIG, brandHue: 30 });

    run(["preset", "random"], p.env);

    expect(lastLog(p)).toMatch(/^[ab][0-9A-Za-z]+$/u);
    expect(() => {
      run(["preset", "encode", '{"brandHue": 7}'], p.env);
    }).toThrow(CliError);
    expect(() => {
      run(["preset", "decode", "zzz"], p.env);
    }).toThrow(CliError);
  });
});

describe("arguments and errors", () => {
  test("no command or --help prints usage", () => {
    const p = viteApp();
    run([], p.env);

    expect(lastLog(p)).toContain("Usage: polymorph <command>");

    run(["--help"], p.env);

    expect(lastLog(p)).toContain("preset random");
  });

  test.each([
    [["frobnicate"], /Unknown command: frobnicate/u],
    [["apply"], /Usage: polymorph apply <code>/u],
    [["preset", "encode", "not json"], /expects JSON/u],
    [["preset", "encode", "[1, 2]"], /expects a JSON object/u],
    [["preset", "decode"], /is not a valid Polymorph preset code/u],
    [["preset", "css", "zzz"], /is not a valid Polymorph preset code/u],
  ])("%j fails with a readable message", (argv, message) => {
    const p = viteApp();

    expect(() => {
      run(argv, p.env);
    }).toThrow(message);
  });

  test("explains a missing or invalid package.json", () => {
    const empty = project({});

    expect(() => {
      run(["apply", encode(DEFAULT_CONFIG)], empty.env);
    }).toThrow(/No package.json/u);

    const notObject = project({ "package.json": "[]" });

    expect(() => {
      run(["apply", encode(DEFAULT_CONFIG)], notObject.env);
    }).toThrow(/is not a JSON object/u);
  });

  test.each([
    ["yarn.lock", "yarn"],
    ["bun.lock", "bun"],
    ["package-lock.json", "npm"],
  ])("installs with the package manager of %s", (lockfile, pm) => {
    const p = project({
      "package.json": JSON.stringify({ devDependencies: { tailwindcss: "^4.3.0" } }),
      [lockfile]: "",
    });
    run(["apply", inter], p.env);

    expect(p.installs[0]?.[0]).toBe(pm);
  });

  test("ignores a polymorph field that isn't an object", () => {
    const p = project({ "package.json": JSON.stringify({ polymorph: "nope" }), "pnpm-lock.yaml": "" });
    run(["apply", encode(DEFAULT_CONFIG)], p.env);

    expect(JSON.parse(p.read("package.json"))).toMatchObject({ polymorph: { css: "src/polymorph.css" } });
  });
});
