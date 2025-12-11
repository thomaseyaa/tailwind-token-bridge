/**
 * `borderRadius` tokens map almost 1:1 onto Tailwind's `theme.borderRadius`.
 * Same shape as spacing: flat key/value with `dimension` type.
 */

interface UnknownNode {
  [key: string]: unknown;
}

interface DimensionLeaf {
  $value: string;
  $type?: string;
}

function isDimensionLeaf(node: unknown): node is DimensionLeaf {
  return (
    typeof node === "object" &&
    node !== null &&
    "$value" in (node as UnknownNode) &&
    typeof (node as UnknownNode).$value === "string"
  );
}

export function parseBorderRadius(input: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (typeof input !== "object" || input === null) return result;

  for (const [key, value] of Object.entries(input as UnknownNode)) {
    if (key.startsWith("$")) continue;
    if (isDimensionLeaf(value)) {
      result[key] = value.$value;
    }
  }

  return result;
}
