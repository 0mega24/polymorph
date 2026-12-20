import { compile } from "@tailwindcss/node";
import { expect, test } from "vitest";

function ignoreDependency(): void {
  // Tailwind reports imported files here for watch mode; a one-off test build doesn't need them.
}

// Compiles styles/theme.css (or another file there) with Tailwind itself, the way a consumer's build does.
async function compiler(file = "theme.css"): ReturnType<typeof compile> {
  const base = new URL("../styles", import.meta.url).pathname;
  const compiled = await compile(`@import "tailwindcss";\n@import "./${file}";`, {
    base,
    onDependency: ignoreDependency,
  });
  return compiled;
}

async function build(candidates: readonly string[], file = "theme.css"): Promise<string> {
  const built = await compiler(file);
  return built.build([...candidates]);
}

// [utility candidate, CSS it must produce]
const EXPECTED: readonly (readonly [string, string | RegExp])[] = [
  ["dark:bg-primary", String.raw`.dark\:bg-primary:where(.dark, .dark *)`],
  [
    "dark:bg-primary",
    /@media \(prefers-color-scheme: dark\) \{\s*\.dark\\:bg-primary:not\(:where\(\.light, \.light \*\)\)/u,
  ],
  ["short:hidden", "@media (max-height: 30rem)"],
  ["expanded:grid-cols-2", "@media (width >= 52.5rem)"],
  ["@wide:grid-cols-4", "@container (width >= 150rem)"],
  ["pb-safe", "padding-bottom: env(safe-area-inset-bottom)"],
  ["pb-safe-4", "padding-bottom: max(calc(var(--spacing) * 4), env(safe-area-inset-bottom))"],
  ["hit-area", "width: max(100%, 44px)"],
  ["scrollbar-thin", "scrollbar-width: thin"],
  ["pixel-shift", /:root\[data-display\]\s+\.pixel-shift\s*\{[^}]*animation: pm-pixel-shift/u],
  ["shadow-md", "calc(0.1 * var(--pm-shadow-strength))"],
  ["font-heading", "font-family: var(--pm-font-heading)"],
  ["rounded-lg", "border-radius: var(--radius)"],
];

test.each(EXPECTED)("%s compiles to the expected CSS", async (candidate, expected) => {
  await expect(build([candidate])).resolves.toMatch(expected);
});

// The default preset's primary colour shows the preset CSS is included.
test.each([
  "font-size: calc(clamp(100%, 75% + 0.2083vw, 125%) * var(--pm-font-scale, 1) * var(--pm-display-scale, 1))",
  "--pm-display-scale: 1.5",
  "filter: brightness(0.6)",
  "@keyframes pm-pixel-shift",
  "color-scheme: light dark",
  "@media (prefers-reduced-motion: reduce)",
  "--primary: oklch(0.55 0.16 255)",
])("base CSS contains %s", async (expected) => {
  await expect(build([])).resolves.toContain(expected);
});

test("theme-core.css is theme.css without its @source of the whole package", async () => {
  const candidates = ["bg-primary", "hit-area", "dark:bg-primary"];
  const full = await compiler();
  const core = await compiler("theme-core.css");

  await expect(build(candidates, "theme-core.css")).resolves.toBe(full.build(candidates));
  expect(full.sources.map((source) => source.pattern)).toStrictEqual(["../dist"]);
  expect(core.sources).toStrictEqual([]);
});
