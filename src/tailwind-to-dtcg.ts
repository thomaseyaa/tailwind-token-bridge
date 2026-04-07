import { readFileSync } from "fs";

interface DTCGOutput {
  [key: string]: unknown;
}

interface DTCGToken {
  $value: string;
  $type: string;
}

export function tailwindToDTCG(filePath: string): DTCGOutput {
  const content = readFileSync(filePath, "utf-8");

  // Extract the theme object from the config file
  const themeMatch = content.match(/theme\s*:\s*\{([\s\S]*)\}\s*,?\s*\}/);
  if (!themeMatch) throw new Error("Could not find theme object in Tailwind config");

  // Parse individual sections
  const output: DTCGOutput = {};

  const colorsMatch = content.match(/colors\s*:\s*(\{[\s\S]*?\n\s{4}\})/);
  if (colorsMatch) {
    output.color = parseSection(colorsMatch[1], "color");
  }

  const spacingMatch = content.match(/spacing\s*:\s*(\{[\s\S]*?\n\s{4}\})/);
  if (spacingMatch) {
    output.spacing = parseSection(spacingMatch[1], "dimension");
  }

  const borderRadiusMatch = content.match(/borderRadius\s*:\s*(\{[\s\S]*?\n\s{4}\})/);
  if (borderRadiusMatch) {
    output.borderRadius = parseSection(borderRadiusMatch[1], "dimension");
  }

  const fontFamilyMatch = content.match(/fontFamily\s*:\s*(\{[\s\S]*?\n\s{4}\})/);
  if (fontFamilyMatch) {
    output.typography = parseFontFamily(fontFamilyMatch[1]);
  }

  return output;
}

function parseSection(raw: string, type: string): DTCGOutput {
  const result: DTCGOutput = {};
  const entries = raw.matchAll(/(\w+)\s*:\s*(?:"([^"]+)"|'([^']+)'|\{([\s\S]*?)\})/g);

  for (const match of entries) {
    const key = match[1];
    const value = match[2] || match[3];
    const nested = match[4];

    if (value) {
      result[key] = { $value: value, $type: type } as DTCGToken;
    } else if (nested) {
      result[key] = parseSection(`{${nested}}`, type);
    }
  }

  return result;
}

function parseFontFamily(raw: string): DTCGOutput {
  const result: DTCGOutput = {};
  const entries = raw.matchAll(/(\w+)\s*:\s*\["([^"]+)"\]/g);

  for (const match of entries) {
    const key = match[1];
    const value = match[2];
    result[key] = {
      fontFamily: { $value: value, $type: "fontFamily" } as DTCGToken,
    };
  }

  return result;
}

export function formatDTCG(output: DTCGOutput): string {
  return JSON.stringify(output, null, 2) + "\n";
}
