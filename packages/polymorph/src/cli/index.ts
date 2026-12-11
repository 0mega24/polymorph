#!/usr/bin/env node
import { spawnSync } from "node:child_process";

import { CliError } from "./env.ts";
import { run } from "./run.ts";

try {
  run(process.argv.slice(2), {
    cwd: process.cwd(),
    log: (message) => {
      console.log(message);
    },
    install(pm, packages, cwd) {
      const args = [pm === "npm" ? "install" : "add", ...packages];
      console.log(`Running: ${pm} ${args.join(" ")}`);
      const result = spawnSync(pm, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
      if (result.status !== 0) {
        throw new CliError(`${pm} couldn't install: ${packages.join(" ")}`);
      }
    },
  });
} catch (error) {
  // Bad arguments (node:util parseArgs) and CliError are expected: print the message, no stack trace.
  const badArgs = error instanceof TypeError && "code" in error && String(error.code).startsWith("ERR_PARSE_ARGS");
  if (!(error instanceof CliError || badArgs)) {
    throw error;
  }
  console.error(error.message);
  process.exitCode = 1;
}
