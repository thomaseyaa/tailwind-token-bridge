/**
 * Minimal DTCG color token parser. The DTCG draft uses `$value` + `$type` on
 * leaf nodes. Tokens can be nested in arbitrary groups (e.g. `color.neutral.100`).
 *
 * For now we ignore aliases (`{color.primary}` references) and assume every
 * leaf carries a literal hex string. References will come once the basics are
 * stable.
 */

export interface DTCGLeaf {
  $value: string;
  $type?: string;
}

export interface ColorTree {
  [key: string]: string | ColorTree;
}

interface UnknownNode {
  [key: string]: unknown;
}

function isLeaf(node: unknown): node is DTCGLeaf {
  return (
    typeof node === "object" &&
    node !== null &&
    "$value" in (node as UnknownNode) &&
    typeof (node as UnknownNode).$value === "string"
  );
}

export function parseColors(input: unknown): ColorTree {
  if (typeof input !== "object" || input === null) {
    return {};
  }

  const result: ColorTree = {};

  for (const [key, value] of Object.entries(input as UnknownNode)) {
    // Skip DTCG group metadata keys like `$description`, `$type`, etc.
    if (key.startsWith("$")) continue;

    if (isLeaf(value)) {
      result[key] = value.$value;
    } else if (typeof value === "object" && value !== null) {
      result[key] = parseColors(value);
    }
  }

  return result;
}
