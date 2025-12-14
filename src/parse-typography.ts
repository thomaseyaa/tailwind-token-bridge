/**
 * DTCG composite typography tokens have a `$value` object with `fontFamily`,
 * `fontSize`, `fontWeight`, etc. The W3C draft is still in motion here; we
 * support the most common shape: a top-level `typography` group whose
 * children are composite tokens.
 *
 * For Tailwind we project this onto two separate maps: `fontFamily` and
 * `fontSize`. Anything else (weight, line-height) is ignored for now.
 */

interface UnknownNode {
  [key: string]: unknown;
}

interface CompositeLeaf {
  $value: {
    fontFamily?: string;
    fontSize?: string;
    [key: string]: unknown;
  };
  $type?: string;
}

function isCompositeLeaf(node: unknown): node is CompositeLeaf {
  if (typeof node !== "object" || node === null) return false;
  const v = (node as UnknownNode).$value;
  return typeof v === "object" && v !== null;
}

export interface TypographyMaps {
  fontFamily: Record<string, string[]>;
  fontSize: Record<string, string>;
}

export function parseTypography(input: unknown): TypographyMaps {
  const fontFamily: Record<string, string[]> = {};
  const fontSize: Record<string, string> = {};

  if (typeof input !== "object" || input === null) {
    return { fontFamily, fontSize };
  }

  for (const [name, raw] of Object.entries(input as UnknownNode)) {
    if (name.startsWith("$")) continue;
    if (!isCompositeLeaf(raw)) continue;

    const value = raw.$value;
    if (typeof value.fontFamily === "string") {
      // Tailwind expects an array of family fallbacks; we pass the single
      // family for now and let users extend it manually.
      fontFamily[name] = [value.fontFamily];
    }
    if (typeof value.fontSize === "string") {
      fontSize[name] = value.fontSize;
    }
  }

  return { fontFamily, fontSize };
}
