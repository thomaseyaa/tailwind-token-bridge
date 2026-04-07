import { describe, it, expect } from "vitest";
import { dtcgToTailwind } from "../src/dtcg-to-tailwind.js";
import { tailwindToDTCG } from "../src/tailwind-to-dtcg.js";
import { resolve } from "path";

const fixturesDir = resolve(import.meta.dirname, "../fixtures");

describe("dtcgToTailwind", () => {
  it("converts colors", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    expect(theme.colors).toBeDefined();
    expect((theme.colors as Record<string, unknown>).primary).toBe("#3B82F6");
  });

  it("converts nested colors", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    const neutral = (theme.colors as Record<string, unknown>).neutral as Record<string, string>;
    expect(neutral["100"]).toBe("#F5F5F5");
    expect(neutral["900"]).toBe("#171717");
  });

  it("converts spacing", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    expect(theme.spacing?.sm).toBe("8px");
    expect(theme.spacing?.md).toBe("16px");
    expect(theme.spacing?.lg).toBe("32px");
  });

  it("converts borderRadius", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    expect(theme.borderRadius?.sm).toBe("4px");
    expect(theme.borderRadius?.lg).toBe("16px");
  });

  it("converts font families", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    expect(theme.fontFamily?.heading).toEqual(["Inter"]);
    expect(theme.fontFamily?.body).toEqual(["System UI"]);
  });

  it("converts font sizes", () => {
    const theme = dtcgToTailwind(resolve(fixturesDir, "tokens.json"));
    expect(theme.fontSize?.heading).toBe("24px");
    expect(theme.fontSize?.body).toBe("16px");
  });
});

describe("tailwindToDTCG", () => {
  it("extracts colors", () => {
    const tokens = tailwindToDTCG(resolve(fixturesDir, "tailwind.config.js"));
    expect(tokens.color).toBeDefined();
    const color = tokens.color as Record<string, unknown>;
    const primary = color.primary as { $value: string };
    expect(primary.$value).toBe("#3B82F6");
  });

  it("extracts spacing", () => {
    const tokens = tailwindToDTCG(resolve(fixturesDir, "tailwind.config.js"));
    const spacing = tokens.spacing as Record<string, unknown>;
    const sm = spacing.sm as { $value: string };
    expect(sm.$value).toBe("8px");
  });

  it("extracts font families", () => {
    const tokens = tailwindToDTCG(resolve(fixturesDir, "tailwind.config.js"));
    const typography = tokens.typography as Record<string, unknown>;
    expect(typography.heading).toBeDefined();
  });
});
