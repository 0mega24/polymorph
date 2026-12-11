import { parseArgs } from "node:util";

import { decode, encode, randomConfig } from "../preset/codec.ts";
import { toCss } from "../preset/css.ts";
import { DEFAULT_CONFIG } from "../preset/fields.ts";
import type { PresetConfig } from "../preset/fields.ts";
import { presetSelector } from "../preset/preset-selector.ts";
import { apply } from "./apply.ts";
import { CliError } from "./env.ts";
import type { Env } from "./env.ts";
import { init } from "./init.ts";
import { isRecord } from "./package-json.ts";

const HELP = `Usage: polymorph <command>

  init [--css <file>] [--preset <code>] [--no-install]
      Set up Polymorph in this app: adds the CSS imports to your main CSS file
      (the one with @import "tailwindcss"), writes polymorph.css and installs packages.

  apply <code> [--css <file>] [--no-install]
      Switch the app to a preset code: rewrites polymorph.css and installs the
      fonts and icon library that preset uses.

  preset decode <code>     Show the settings inside a code (JSON).
  preset encode [json]     Make a code from settings (JSON, merged over the defaults).
  preset random            Make a random code.
  preset css <code>        Print the CSS of a code for <StaticThemeScope preset="<code>" css={…}>.
`;

type Args = {
  readonly positionals: readonly string[];
  readonly css: string | undefined;
  readonly preset: string | undefined;
  readonly install: boolean;
};

function parse(argv: readonly string[]): Args & { help: boolean } {
  const { values, positionals } = parseArgs({
    args: [...argv],
    allowPositionals: true,
    options: {
      css: { type: "string" },
      preset: { type: "string" },
      "no-install": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  return {
    positionals,
    css: values.css,
    preset: values.preset,
    install: !values["no-install"],
    help: values.help,
  };
}

function encodeCommand(env: Env, json: string | undefined): void {
  let partial: unknown = null;
  try {
    partial = JSON.parse(json ?? "{}");
  } catch {
    throw new CliError(`preset encode expects JSON, e.g. '{"brandHue": 30}'.`);
  }
  if (!isRecord(partial)) {
    throw new CliError("preset encode expects a JSON object.");
  }
  try {
    // encode() validates every field at runtime, so unknown values are rejected there.
    env.log(encode({ ...DEFAULT_CONFIG, ...partial }));
  } catch (error) {
    throw new CliError(error instanceof Error ? error.message : String(error));
  }
}

function decodeOrFail(code: string): PresetConfig {
  const cfg = decode(code);
  if (!cfg) {
    throw new CliError(`"${code}" is not a valid Polymorph preset code.`);
  }
  return cfg;
}

type Command = (env: Env, args: Args) => void;

const COMMANDS: Readonly<Record<string, Command>> = {
  init: (env, args) => {
    init(env, args);
  },
  apply: (env, { positionals, css, install }) => {
    const [, code] = positionals;
    if (code === undefined) {
      throw new CliError("Usage: polymorph apply <code>");
    }
    apply(env, code, { css, install });
  },
  "preset decode": (env, { positionals }) => {
    env.log(JSON.stringify(decodeOrFail(positionals[2] ?? ""), null, 2));
  },
  "preset css": (env, { positionals }) => {
    const code = positionals[2] ?? "";
    env.log(toCss(decodeOrFail(code), presetSelector(code)));
  },
  "preset encode": (env, { positionals }) => {
    encodeCommand(env, positionals[2]);
  },
  "preset random": (env) => {
    env.log(encode(randomConfig()));
  },
};

export function run(argv: readonly string[], env: Env): void {
  const args = parse(argv);
  const [first, second] = args.positionals;
  if (args.help || first === undefined) {
    env.log(HELP);
    return;
  }
  const command = COMMANDS[first] ?? COMMANDS[`${first} ${second ?? ""}`];
  if (!command) {
    throw new CliError(`Unknown command: ${args.positionals.join(" ")}\n\n${HELP}`);
  }
  command(env, args);
}
