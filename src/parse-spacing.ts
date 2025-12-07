/**
 * Spacing tokens in DTCG live under a `spacing` group with `$type: "dimension"`.
 * Unlike colors they are usually flat (sm, md, lg, ...), but we accept nested
 * groups just in case.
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

export function parseSpacing(input: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (typeof input !== "object" || input === null) return result;

  for (const [key, value] of Object.entries(input as UnknownNode)) {
    if (key.startsWith("$")) continue;
    if (isDimensionLeaf(value)) {
      result[key] = value.$value;
    }
    // Nested dimension groups are rare for spacing; flatten only the top
    // level for the first cut. We'll revisit if we hit real-world cases.
  }

  return result;
}
