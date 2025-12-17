import type { TailwindTheme } from "./index.js";

/**
 * Render a `TailwindTheme` as a runnable `tailwind.config.js` module.
 *
 * The output is intentionally formatted by hand rather than going through a
 * full JS code generator: the theme is JSON-serialisable so we lean on
 * JSON.stringify for nested colour groups and patch the indentation.
 */
export function formatTailwindConfig(theme: TailwindTheme): string {
  const lines: string[] = [];

  lines.push("/** @type {import('tailwindcss').Config} */");
  lines.push("export default {");
  lines.push("  theme: {");

  if (theme.colors) lines.push(renderSection("colors", theme.colors));
  if (theme.spacing) lines.push(renderSection("spacing", theme.spacing));
  if (theme.borderRadius) lines.push(renderSection("borderRadius", theme.borderRadius));
  if (theme.fontFamily) lines.push(renderSection("fontFamily", theme.fontFamily));
  if (theme.fontSize) lines.push(renderSection("fontSize", theme.fontSize));

  lines.push("  },");
  lines.push("};");
  lines.push("");

  return lines.join("\n");
}

function renderSection(key: string, value: unknown): string {
  const json = JSON.stringify(value, null, 2);
  // Indent every line of the JSON block by 4 spaces so it nests cleanly
  // under `theme:` (which is at 2 spaces).
  const indented = json
    .split("\n")
    .map((line, idx) => (idx === 0 ? line : "    " + line))
    .join("\n");

  return `    ${key}: ${indented},`;
}
