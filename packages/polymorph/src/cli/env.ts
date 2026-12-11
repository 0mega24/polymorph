export type PackageManager = "pnpm" | "yarn" | "bun" | "npm";

/** Everything the CLI touches outside itself, so tests can run it against a temp folder. */
export type Env = {
  readonly cwd: string;
  readonly log: (message: string) => void;
  readonly install: (pm: PackageManager, packages: readonly string[], cwd: string) => void;
};

/** An expected failure: printed without a stack trace. */
export class CliError extends Error {
  public override readonly name = "CliError";
}
