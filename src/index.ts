import { readFileSync } from "node:fs";
import { parseColors } from "./parse-colors.js";
import { parseSpacing } from "./parse-spacing.js";
import { parseBorderRadius } from "./parse-border-radius.js";
import { parseTypography } from "./parse-typography.js";

export interface TailwindTheme {
  colors?: Record<string, unknown>;
  spacing?: Record<string, string>;
  borderRadius?: Record<string, string>;
  fontFamily?: Record<string, string[]>;
  fontSize?: Record<string, string>;
}

/**
 * Read a DTCG token file from disk and produce a partial Tailwind `theme`
 * object. One-way only: there is no inverse direction yet.
 */
export function buildThemeFromFile(filePath: string): TailwindTheme {
  const raw = readFileSync(filePath, "utf-8");
  const tokens = JSON.parse(raw) as Record<string, unknown>;
  return buildTheme(tokens);
}

export function buildTheme(tokens: Record<string, unknown>): TailwindTheme {
  const theme: TailwindTheme = {};

  if (tokens.color !== undefined) {
    theme.colors = parseColors(tokens.color);
  }
  if (tokens.spacing !== undefined) {
    theme.spacing = parseSpacing(tokens.spacing);
  }
  if (tokens.borderRadius !== undefined) {
    theme.borderRadius = parseBorderRadius(tokens.borderRadius);
  }
  if (tokens.typography !== undefined) {
    const { fontFamily, fontSize } = parseTypography(tokens.typography);
    if (Object.keys(fontFamily).length > 0) theme.fontFamily = fontFamily;
    if (Object.keys(fontSize).length > 0) theme.fontSize = fontSize;
  }

  return theme;
}
