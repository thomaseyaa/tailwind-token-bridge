import { readFileSync } from "fs";

interface DTCGToken {
  $value: string;
  $type: string;
}

type DTCGNode = DTCGToken | Record<string, unknown>;

export interface TailwindTheme {
  colors?: Record<string, unknown>;
  spacing?: Record<string, string>;
  borderRadius?: Record<string, string>;
  fontFamily?: Record<string, string[]>;
  fontSize?: Record<string, string>;
}

export function dtcgToTailwind(filePath: string): TailwindTheme {
  const content = readFileSync(filePath, "utf-8");
  const data = JSON.parse(content);
  const theme: TailwindTheme = {};

  if (data.color) theme.colors = extractValues(data.color);
  if (data.spacing) theme.spacing = flatExtractValues(data.spacing);
  if (data.borderRadius) theme.borderRadius = flatExtractValues(data.borderRadius);

  if (data.typography) {
    const fonts: Record<string, string[]> = {};
    const sizes: Record<string, string> = {};

    for (const [name, group] of Object.entries(data.typography)) {
      const g = group as Record<string, DTCGNode>;
      if (g.fontFamily && (g.fontFamily as DTCGToken).$value) {
        fonts[name] = [(g.fontFamily as DTCGToken).$value];
      }
      if (g.fontSize && (g.fontSize as DTCGToken).$value) {
        sizes[name] = (g.fontSize as DTCGToken).$value;
      }
    }

    if (Object.keys(fonts).length > 0) theme.fontFamily = fonts;
    if (Object.keys(sizes).length > 0) theme.fontSize = sizes;
  }

  return theme;
}

function extractValues(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith("$")) continue;
    const node = value as DTCGNode;

    if ("$value" in node) {
      result[key] = (node as DTCGToken).$value;
    } else {
      result[key] = extractValues(node as Record<string, unknown>);
    }
  }

  return result;
}

function flatExtractValues(obj: Record<string, unknown>): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith("$")) continue;
    const node = value as DTCGNode;

    if ("$value" in node) {
      result[key] = (node as DTCGToken).$value;
    }
  }

  return result;
}

export function formatTailwindConfig(theme: TailwindTheme): string {
  const lines: string[] = [];
  lines.push("/** @type {import('tailwindcss').Config} */");
  lines.push("export default {");
  lines.push("  theme: {");

  if (theme.colors) {
    lines.push(`    colors: ${JSON.stringify(theme.colors, null, 6).replace(/\n/g, "\n    ")},`);
  }
  if (theme.spacing) {
    lines.push(`    spacing: ${JSON.stringify(theme.spacing, null, 6).replace(/\n/g, "\n    ")},`);
  }
  if (theme.borderRadius) {
    lines.push(`    borderRadius: ${JSON.stringify(theme.borderRadius, null, 6).replace(/\n/g, "\n    ")},`);
  }
  if (theme.fontFamily) {
    lines.push(`    fontFamily: ${JSON.stringify(theme.fontFamily, null, 6).replace(/\n/g, "\n    ")},`);
  }
  if (theme.fontSize) {
    lines.push(`    fontSize: ${JSON.stringify(theme.fontSize, null, 6).replace(/\n/g, "\n    ")},`);
  }

  lines.push("  },");
  lines.push("};");

  return lines.join("\n") + "\n";
}
